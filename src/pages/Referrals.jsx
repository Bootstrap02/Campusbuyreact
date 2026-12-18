import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints } from '../lib/api.js';
import { timeAgo } from '../lib/format.js';
import Avatar from '../components/ui/Avatar.jsx';
import Button from '../components/ui/Button.jsx';
import { EmptyState, ErrorState, PageLoader } from '../components/ui/Feedback.jsx';
import Icon from '../components/ui/Icon.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

export default function Referrals() {
  useDocumentTitle('Referrals');
  const { user } = useAuth();
  const toast = useToast();
  const { data, loading, error, reload } = useFetch(() => endpoints.referrals(), [], { emptyOn404: true });
  const link = `${window.location.origin}/signup?ref=${user._id}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(link); toast.success('Link copied'); } catch { toast.error('Copy failed. Select the link and copy it manually.'); }
  };

  return (
    <div className="container-page max-w-2xl py-6">
      <PageHeader title="Referrals" subtitle="Invite friends to Campusify with your personal link." />
      <div className="card mb-6 flex items-center gap-2 p-3">
        <input readOnly value={link} className="input" aria-label="Your referral link" onFocus={(e) => e.target.select()} />
        <Button onClick={copy}><Icon name="copy" className="h-4 w-4" />Copy</Button>
      </div>
      {loading && <PageLoader />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && data?.length === 0 && <EmptyState title="No referrals yet" text="Share your link to see who joins." />}
      {data?.length > 0 && (
        <ul className="card divide-y divide-ink-100">
          {data.map((r) => (
            <li key={r._id} className="flex items-center gap-3 p-3">
              <Avatar user={r} /><span className="flex-1 font-semibold">{r.firstname} {r.lastname}</span><span className="text-xs text-ink-500">{timeAgo(r.createdAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
