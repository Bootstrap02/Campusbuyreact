import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints } from '../lib/api.js';
import { formatPrice, productImages, productTitle, timeAgo, toInternationalPhone } from '../lib/format.js';
import ImageGallery from '../components/product/ImageGallery.jsx';
import WishlistButton from '../components/product/WishlistButton.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import Button from '../components/ui/Button.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';
import Field from '../components/ui/Field.jsx';
import { ErrorState, PageLoader } from '../components/ui/Feedback.jsx';
import Icon from '../components/ui/Icon.jsx';

function Detail({ label, value }) {
  if (!value) return null;
  return <div className="rounded-xl bg-cream p-3"><dt className="text-xs text-ink-500">{label}</dt><dd className="text-sm font-semibold">{value}</dd></div>;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { data: product, loading, error, reload } = useFetch(() => endpoints.product(id), [id]);
  const { data: seller } = useFetch(() => endpoints.store(product.sellerId), [product?.sellerId], { enabled: !!product?.sellerId });
  const [message, setMessage] = useState('Hi, is this still available?');
  const [sending, setSending] = useState(false);
  const [callback, setCallback] = useState(false);
  const [cb, setCb] = useState({ fullname: '', mobile: '' });
  const [cbLoading, setCbLoading] = useState(false);
  useDocumentTitle(product ? productTitle(product) : 'Listing');

  if (loading) return <PageLoader />;
  if (error) return <ErrorState error={error.status === 404 ? { message: 'This listing was removed or does not exist.' } : error} onRetry={error.status === 404 ? undefined : reload} />;

  const images = productImages(product);
  const mine = user && String(product.sellerId) === String(user._id);
  const phone = product.mobile;

  const requireAuth = () => {
    if (user) return true;
    toast.info('Sign in to contact the seller.');
    navigate('/signin', { state: { from: `/product/${id}` } });
    return false;
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!requireAuth() || !message.trim()) return;
    setSending(true);
    try {
      const res = await endpoints.startConversation(id, message.trim());
      toast.success('Message sent');
      navigate(`/messages/${res.conversationId}`);
    } catch (err) { toast.error(err.message); } finally { setSending(false); }
  };

  const sendCallback = async () => {
    setCbLoading(true);
    try {
      await endpoints.requestCallback(id, cb);
      toast.success('Callback requested. The seller will call you.');
      setCallback(false);
    } catch (err) { toast.error(err.message); } finally { setCbLoading(false); }
  };

  return (
    <div className="container-page py-6">
      <nav className="mb-4 text-sm text-ink-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:underline">Home</Link> / <Link to={`/search?category=${encodeURIComponent(product.category || '')}`} className="hover:underline">{product.category || 'Listings'}</Link>
      </nav>
      <div className="grid gap-8 lg:grid-cols-2">
        <ImageGallery images={images} title={productTitle(product)} />
        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">{productTitle(product)}</h1>
            <WishlistButton productId={product._id} className="!border !border-ink-100" />
          </div>
          <p className="mt-2 text-3xl font-extrabold">{formatPrice(product.price ?? product.price1)}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500"><Icon name="pin" className="h-4 w-4" />{product.location || product.university || 'On campus'} · Posted {timeAgo(product.createdAt)}</p>

          <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Detail label="Condition" value={product.condition} />
            <Detail label="Brand" value={product.brand} />
            <Detail label="Color" value={product.color} />
            <Detail label="In stock" value={product.stock} />
            <Detail label="Seller type" value={product.person} />
            <Detail label="Campus" value={product.university} />
          </dl>

          {product.description && <section className="mt-6"><h2 className="mb-1 font-bold">Description</h2><p className="whitespace-pre-line text-sm text-ink-700">{product.description}</p></section>}
          {product.details && <section className="mt-4"><h2 className="mb-1 font-bold">More details</h2><p className="whitespace-pre-line text-sm text-ink-700">{product.details}</p></section>}

          <div className="card mt-6 p-4">
            <div className="flex items-center gap-3">
              <Avatar user={seller || { firstname: product.seller }} size="h-11 w-11" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{product.seller || 'Seller'}</p>
                <Link to={`/store/${product.sellerId}`} className="text-sm text-ink-500 underline">View all their listings</Link>
              </div>
            </div>

            {mine ? (
              <div className="mt-4 flex gap-2"><Button to={`/sell/${product._id}`} variant="outline" className="flex-1"><Icon name="edit" className="h-4 w-4" />Edit listing</Button></div>
            ) : (
              <>
                <form onSubmit={sendMessage} className="mt-4 space-y-2">
                  <Field as="textarea" rows={2} label="Message the seller" value={message} maxLength={500} onChange={(e) => setMessage(e.target.value)} />
                  <Button type="submit" className="w-full" loading={sending}><Icon name="send" className="h-4 w-4" />Send message</Button>
                </form>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {phone && <a className="btn-outline" href={`tel:${phone}`}><Icon name="phone" className="h-4 w-4" />Call</a>}
                  {phone && <a className="btn-outline" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${toInternationalPhone(phone)}?text=${encodeURIComponent(`Hi, I'm interested in "${productTitle(product)}" on Campusify.\n${window.location.href}`)}`}>WhatsApp</a>}
                  <Button variant="ghost" className="col-span-2" onClick={() => requireAuth() && setCallback(true)}>Request a callback</Button>
                </div>
              </>
            )}
          </div>

          <div className="mt-4 flex gap-3 rounded-xl bg-brand-soft p-4 text-sm">
            <Icon name="shield" className="h-5 w-5 shrink-0 text-brand-deep" />
            <p><strong>Stay safe:</strong> meet in a public campus spot, inspect the item before paying, and never send money in advance. <Link to="/safety" className="underline">Read safety tips</Link></p>
          </div>
        </div>
      </div>

      <ConfirmDialog open={callback} title="Request a callback" confirmLabel="Request" loading={cbLoading} onCancel={() => setCallback(false)} onConfirm={sendCallback}>
        <div className="mt-4 space-y-3">
          <Field label="Your name" value={cb.fullname} onChange={(e) => setCb({ ...cb, fullname: e.target.value })} />
          <Field label="Phone number" inputMode="tel" value={cb.mobile} onChange={(e) => setCb({ ...cb, mobile: e.target.value })} />
        </div>
      </ConfirmDialog>
    </div>
  );
}
