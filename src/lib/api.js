import { API_URL } from './config.js';

const STORAGE_KEY = 'campusify.session';

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

// ---- session storage (token + minimal profile). The refresh token itself lives in an httpOnly cookie.
export const session = {
  read() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; } catch { return null; }
  },
  write(value) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(value)); } catch { /* private mode */ }
  },
  clear() {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  },
};

let onSessionExpired = () => {};
export const setSessionExpiredHandler = (fn) => { onSessionExpired = fn; };

let refreshing = null; // de-duplicates parallel refresh attempts
const refreshAccessToken = () => {
  if (!refreshing) {
    refreshing = fetch(`${API_URL}/getrefreshtoken`, { credentials: 'include' })
      .then(async (res) => {
        if (!res.ok) throw new Error('refresh failed');
        const data = await res.json();
        session.write({ accessToken: data.accessToken, user: { ...(session.read()?.user || {}), ...stripToken(data) } });
        return data.accessToken;
      })
      .finally(() => { refreshing = null; });
  }
  return refreshing;
};

const stripToken = ({ accessToken, ...rest }) => rest;

const buildQuery = (params) => {
  const q = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '' && v !== 'All Universities' && v !== 'All') q.set(k, v);
  });
  const s = q.toString();
  return s ? `?${s}` : '';
};

async function request(method, path, { body, params, auth = true, formData } = {}, retried = false) {
  const headers = {};
  const token = session.read()?.accessToken;
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let res;
  try {
    res = await fetch(`${API_URL}${path}${buildQuery(params)}`, {
      method,
      headers,
      credentials: 'include',
      body: formData || (body !== undefined ? JSON.stringify(body) : undefined),
    });
  } catch {
    throw new ApiError('Cannot reach Campusify right now. Check your connection and try again.', 0);
  }

  // Expired access token: try once to get a new one from the refresh cookie
  if (res.status === 401 && auth && token && !retried) {
    try {
      await refreshAccessToken();
      return request(method, path, { body, params, auth, formData }, true);
    } catch {
      session.clear();
      onSessionExpired();
    }
  }

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    const message = (data && (data.message || data.error)) || `Request failed (${res.status})`;
    throw new ApiError(typeof message === 'string' ? message : 'Something went wrong.', res.status, data);
  }
  return data;
}

export const api = {
  get: (path, params, opts) => request('GET', path, { params, ...opts }),
  post: (path, body, opts) => request('POST', path, { body, ...opts }),
  put: (path, body, opts) => request('PUT', path, { body, ...opts }),
  del: (path, body, opts) => request('DELETE', path, { body, ...opts }),
  upload: (path, files, field = 'images') => {
    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append(field, f));
    return request('PUT', path, { formData });
  },
};

// ---- typed endpoints used across the app
export const endpoints = {
  signIn: (data) => api.post('/login', data, { auth: false }),
  signUp: (data, ref) => (ref ? api.post(`/referusers/${ref}`, data, { auth: false }) : api.post('/createuser', data, { auth: false })),
  signOut: () => api.get('/logout', undefined, { auth: false }),
  forgotPassword: (email) => api.post('/forgotpassword', { email }, { auth: false }),
  resetPassword: (token, password) => api.put(`/resetpassword/${token}`, { password }, { auth: false }),

  products: (params) => api.get('/getproducts', params, { auth: false }),
  search: (params) => api.get('/searchproducts', params, { auth: false }),
  product: (id) => api.get(`/getproduct/${id}`, undefined, { auth: false }),
  store: (id) => api.get(`/getmystore/${id}`, undefined, { auth: false }),
  categories: () => api.get('/getcategories', undefined, { auth: false }),
  suggestions: () => api.get('/getsearchinputs', undefined, { auth: false }),

  createProduct: (data) => api.post('/createproduct', data),
  updateProduct: (id, data) => api.put(`/updateproduct/${id}`, data),
  deleteProduct: (id) => api.del(`/deleteproduct/${id}`),
  uploadProductImages: (id, files) => api.upload(`/uploadproductimage/${id}`, files),
  myProducts: () => api.get('/getyourproduct'),

  wishlist: () => api.get('/getwishlist'),
  toggleWishlist: (productId) => api.put('/addwishlist', { productId }),

  conversations: () => api.get('/getconversations'),
  conversation: (id) => api.get(`/getconversation/${id}`),
  startConversation: (productId, message) => api.post(`/createmessage/${productId}`, { message }),
  reply: (id, message) => api.put(`/updateconversation/${id}`, { message }),
  markRead: (id) => api.put(`/createreadmessages/${id}`, {}),
  deleteConversation: (id) => api.del(`/deleteconversation/${id}`),

  requestCallback: (productId, data) => api.post(`/requestcallback/${productId}`, data),
  callbacks: () => api.get('/getcallback'),
  notifications: () => api.get('/getnotification'),
  referrals: () => api.get('/getyourreferrals'),

  getUser: (id) => api.get(`/getuser/${id}`),
  updateUser: (id, data) => api.put(`/updateuser/${id}`, data),
  updatePassword: (id, data) => api.put(`/updatepassword/${id}`, data),
  uploadAvatar: (id, files) => api.upload(`/uploaduserimage/${id}`, files),
  deleteAccount: (password) => api.del('/deleteaccount', { password }),
  contact: (data) => api.post('/contactus', data, { auth: false }),
  storeByName: (name) => api.get(`/getwebsite/${encodeURIComponent(name)}`, undefined, { auth: false }),
};
