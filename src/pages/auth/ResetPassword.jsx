import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useToast } from '../../context/ToastContext.jsx';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { endpoints } from '../../lib/api.js';
import { passwordProblem } from '../../lib/format.js';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import AuthLayout from './AuthLayout.jsx';

export default function ResetPassword() {
  useDocumentTitle('Choose a new password');
  const token = useSearchParams()[0].get('token');
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!token) {
    return <AuthLayout title="Link not valid" subtitle="This reset link is missing its token." footer={<Link to="/forgot-password" className="font-semibold underline">Request a new link</Link>}>{null}</AuthLayout>;
  }

  const submit = async (e) => {
    e.preventDefault();
    const problem = passwordProblem(form.password) || (form.password !== form.confirm ? 'Passwords do not match.' : '');
    if (problem) { setError(problem); return; }
    setLoading(true); setError('');
    try {
      await endpoints.resetPassword(token, form.password);
      toast.success('Password updated. Please sign in.');
      navigate('/signin', { replace: true });
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <AuthLayout title="Choose a new password">
      <form onSubmit={submit} className="space-y-4" noValidate>
        {error && <p role="alert" className="rounded-xl bg-coral/10 p-3 text-sm font-medium text-coral">{error}</p>}
        <Field label="New password" type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} hint="At least 8 characters." />
        <Field label="Confirm password" type="password" autoComplete="new-password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
        <Button type="submit" className="w-full" loading={loading}>Update password</Button>
      </form>
    </AuthLayout>
  );
}
