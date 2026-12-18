import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { endpoints } from '../lib/api.js';
import { passwordProblem } from '../lib/format.js';
import Avatar from '../components/ui/Avatar.jsx';
import Button from '../components/ui/Button.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';
import Field from '../components/ui/Field.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

export default function Account() {
  useDocumentTitle('My account');
  const { user, updateLocalUser, signOut } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ firstname: user.firstname || '', lastname: user.lastname || '', mobile: user.mobile || '', address: user.address || '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [pw, setPw] = useState({ currentPassword: '', password: '' });
  const [pwError, setPwError] = useState('');
  const [savingPw, setSavingPw] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [del, setDel] = useState({ open: false, password: '', loading: false });

  const saveProfile = async (e) => {
    e.preventDefault();
    if (!profile.firstname.trim()) { toast.error('First name is required.'); return; }
    setSavingProfile(true);
    try {
      const updated = await endpoints.updateUser(user._id, profile);
      updateLocalUser({ firstname: updated.firstname, lastname: updated.lastname, mobile: updated.mobile, address: updated.address });
      toast.success('Profile saved');
    } catch (err) { toast.error(err.message); } finally { setSavingProfile(false); }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    const problem = passwordProblem(pw.password) || (!pw.currentPassword ? 'Enter your current password.' : '');
    setPwError(problem);
    if (problem) return;
    setSavingPw(true);
    try {
      await endpoints.updatePassword(user._id, pw);
      setPw({ currentPassword: '', password: '' });
      toast.success('Password updated');
    } catch (err) { setPwError(err.message); } finally { setSavingPw(false); }
  };

  const changePhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/^image\/(jpe?g|png|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) { toast.error('Use a JPG, PNG or WEBP image under 5MB.'); return; }
    setUploading(true);
    try {
      const updated = await endpoints.uploadAvatar(user._id, [file]);
      updateLocalUser({ image: updated.image });
      toast.success('Photo updated');
    } catch (err) { toast.error(err.message); } finally { setUploading(false); }
  };

  const deleteAccount = async () => {
    setDel((d) => ({ ...d, loading: true }));
    try {
      await endpoints.deleteAccount(del.password);
      await signOut();
      toast.success('Your account has been deleted.');
      navigate('/', { replace: true });
    } catch (err) { toast.error(err.message); setDel((d) => ({ ...d, loading: false })); }
  };

  return (
    <div className="container-page max-w-2xl py-6">
      <PageHeader title="My account" />
      <section className="card mb-6 flex items-center gap-4 p-5">
        <Avatar user={user} size="h-16 w-16" />
        <div className="min-w-0 flex-1"><p className="truncate font-bold">{user.firstname} {user.lastname}</p><p className="truncate text-sm text-ink-500">{user.email}</p></div>
        <label className="btn-outline cursor-pointer">{uploading ? 'Uploading…' : 'Change photo'}<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={changePhoto} disabled={uploading} /></label>
      </section>

      <form onSubmit={saveProfile} className="card mb-6 space-y-4 p-5">
        <h2 className="font-bold">Profile</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" value={profile.firstname} onChange={(e) => setProfile({ ...profile, firstname: e.target.value })} />
          <Field label="Last name" value={profile.lastname} onChange={(e) => setProfile({ ...profile, lastname: e.target.value })} />
          <Field label="Phone number" inputMode="tel" value={profile.mobile} onChange={(e) => setProfile({ ...profile, mobile: e.target.value })} />
          <Field label="Address" value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
        </div>
        <Button type="submit" loading={savingProfile}>Save profile</Button>
      </form>

      <form onSubmit={savePassword} className="card mb-6 space-y-4 p-5">
        <h2 className="font-bold">Change password</h2>
        <Field label="Current password" type="password" autoComplete="current-password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} />
        <Field label="New password" type="password" autoComplete="new-password" value={pw.password} onChange={(e) => setPw({ ...pw, password: e.target.value })} error={pwError} hint="At least 8 characters." />
        <Button type="submit" loading={savingPw}>Update password</Button>
      </form>

      <section id="danger" className="card border-coral/30 p-5">
        <h2 className="font-bold text-coral">Delete account</h2>
        <p className="mt-1 text-sm text-ink-500">This permanently deletes your profile and all your listings. It can’t be undone.</p>
        <Button variant="danger" className="mt-4" onClick={() => setDel({ open: true, password: '', loading: false })}>Delete my account</Button>
      </section>

      <ConfirmDialog open={del.open} danger title="Delete your account?" text="Enter your password to confirm." confirmLabel="Delete forever" loading={del.loading} onCancel={() => setDel({ ...del, open: false })} onConfirm={deleteAccount}>
        <div className="mt-4"><Field label="Password" type="password" autoComplete="current-password" value={del.password} onChange={(e) => setDel({ ...del, password: e.target.value })} /></div>
      </ConfirmDialog>
    </div>
  );
}
