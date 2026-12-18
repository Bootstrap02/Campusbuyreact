import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { useCategories } from '../../hooks/useCategories.js';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { endpoints } from '../../lib/api.js';
import { productImages } from '../../lib/format.js';
import { ALL_UNIVERSITIES, universities } from '../../data/universities.js';
import { conditions, sellerTypes } from '../../data/categories.js';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import { PageLoader } from '../../components/ui/Feedback.jsx';
import Icon from '../../components/ui/Icon.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';

const MAX_FILES = 6;
const MAX_MB = 5;
const empty = { title: '', price: '', category: '', condition: '', person: 'individual', brand: '', color: '', stock: '1', description: '', details: '', location: '', university: '', mobile: '' };

/** One screen for creating and editing a listing (replaces the old 6-step wizard). */
export default function SellForm() {
  const { id } = useParams();
  const editing = !!id;
  useDocumentTitle(editing ? 'Edit listing' : 'Sell an item');
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const categories = useCategories();
  const [form, setForm] = useState({ ...empty, mobile: user?.mobile || '', university: user?.university || '' });
  const [files, setFiles] = useState([]);
  const [existing, setExisting] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!editing) return;
    endpoints.product(id)
      .then((p) => {
        if (String(p.sellerId) !== String(user._id)) { toast.error('You can only edit your own listings.'); navigate('/my-listings', { replace: true }); return; }
        setForm({ ...empty, ...Object.fromEntries(Object.keys(empty).map((k) => [k, p[k] ?? empty[k]])) });
        setExisting(productImages(p));
      })
      .catch((err) => { toast.error(err.message); navigate('/my-listings', { replace: true }); })
      .finally(() => setLoading(false));
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  useEffect(() => () => previews.forEach(URL.revokeObjectURL), [previews]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addFiles = (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = '';
    const ok = picked.filter((f) => /^image\/(jpe?g|png|webp)$/.test(f.type) && f.size <= MAX_MB * 1024 * 1024);
    if (ok.length < picked.length) toast.error(`Only JPG, PNG or WEBP images up to ${MAX_MB}MB are allowed.`);
    setFiles((prev) => [...prev, ...ok].slice(0, MAX_FILES));
  };

  const validate = () => {
    const e = {};
    if (form.title.trim().length < 5) e.title = 'Give your listing a clear title (at least 5 characters).';
    if (!(Number(form.price) > 0)) e.price = 'Enter a price greater than 0.';
    if (!form.category) e.category = 'Choose a category.';
    if (!form.condition) e.condition = 'Choose the condition.';
    if (form.description.trim().length < 20) e.description = 'Describe the item in at least 20 characters.';
    if (!form.location.trim()) e.location = 'Where can buyers meet you?';
    if (!editing && !files.length) e.images = 'Add at least one photo. Listings with photos sell faster.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) { toast.error('Please fix the highlighted fields.'); return; }
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price) };
      const product = editing ? await endpoints.updateProduct(id, payload) : await endpoints.createProduct(payload);
      if (files.length) {
        try { await endpoints.uploadProductImages(product._id, files); }
        catch (err) { toast.error(`Listing saved, but photos failed: ${err.message}`); navigate(`/sell/${product._id}`); return; }
      }
      toast.success(editing ? 'Listing updated' : 'Your listing is live!');
      navigate(`/product/${product._id}`);
    } catch (err) { toast.error(err.message); } finally { setSaving(false); }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="container-page max-w-3xl py-6">
      <PageHeader title={editing ? 'Edit listing' : 'Sell an item'} subtitle="Clear photos and an honest description help your item sell faster." />
      <form onSubmit={submit} className="space-y-6" noValidate>
        <section className="card space-y-4 p-5">
          <h2 className="font-bold">Photos</h2>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {existing.length > 0 && files.length === 0 && existing.map((src) => <img key={src} src={src} alt="" className="aspect-square rounded-xl object-cover" />)}
            {previews.map((src, i) => (
              <div key={src} className="relative">
                <img src={src} alt={`New photo ${i + 1}`} className="aspect-square w-full rounded-xl object-cover" />
                <button type="button" onClick={() => setFiles(files.filter((_, n) => n !== i))} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-ink-950/80 text-white" aria-label="Remove photo"><Icon name="x" className="h-3.5 w-3.5" /></button>
              </div>
            ))}
            {files.length < MAX_FILES && (
              <label className="grid aspect-square cursor-pointer place-items-center rounded-xl border-2 border-dashed border-ink-100 text-ink-500 hover:border-brand-deep">
                <span className="flex flex-col items-center gap-1 text-xs font-semibold"><Icon name="image" className="h-6 w-6" />Add photo</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={addFiles} />
              </label>
            )}
          </div>
          {errors.images && <p className="text-xs font-medium text-coral">{errors.images}</p>}
          <p className="text-xs text-ink-500">Up to {MAX_FILES} photos, {MAX_MB}MB each.{editing && ' Adding new photos replaces the current ones.'}</p>
        </section>

        <section className="card space-y-4 p-5">
          <h2 className="font-bold">Details</h2>
          <Field label="Title" value={form.title} onChange={set('title')} error={errors.title} maxLength={100} placeholder="e.g. iPhone XS 64GB, clean" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Price (₦)" inputMode="numeric" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value.replace(/\D/g, '') })} error={errors.price} />
            <Field label="Quantity in stock" inputMode="numeric" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value.replace(/\D/g, '') })} />
            <Field as="select" label="Category" value={form.category} onChange={set('category')} error={errors.category}>
              <option value="">Select…</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </Field>
            <Field as="select" label="Condition" value={form.condition} onChange={set('condition')} error={errors.condition}>
              <option value="">Select…</option>
              {conditions.map((c) => <option key={c}>{c}</option>)}
            </Field>
            <Field label="Brand (optional)" value={form.brand} onChange={set('brand')} />
            <Field label="Color (optional)" value={form.color} onChange={set('color')} />
          </div>
          <Field as="textarea" label="Description" value={form.description} onChange={set('description')} error={errors.description} maxLength={3000} />
          <Field as="textarea" rows={2} label="Extra details (optional)" value={form.details} onChange={set('details')} hint="Warranty, faults, delivery notes…" />
        </section>

        <section className="card space-y-4 p-5">
          <h2 className="font-bold">Where & how to reach you</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Meet-up location" value={form.location} onChange={set('location')} error={errors.location} placeholder="e.g. Main gate, Block C" />
            <Field label="Phone number" inputMode="tel" value={form.mobile} onChange={set('mobile')} />
            <Field as="select" label="Campus" value={form.university} onChange={set('university')}>
              <option value="">Select your school</option>
              {universities.filter((u) => u !== ALL_UNIVERSITIES).map((u) => <option key={u}>{u}</option>)}
            </Field>
            <Field as="select" label="You are selling as" value={form.person} onChange={set('person')}>
              {sellerTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </Field>
          </div>
        </section>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" loading={saving}>{editing ? 'Save changes' : 'Publish listing'}</Button>
        </div>
      </form>
    </div>
  );
}
