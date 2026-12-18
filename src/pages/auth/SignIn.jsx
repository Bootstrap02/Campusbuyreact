import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { isEmail } from '../../lib/format.js';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import AuthLayout from './AuthLayout.jsx';

export default function SignIn() {
  useDocumentTitle('Sign in');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!isEmail(form.email) || !form.password) { setError('Enter your email and password.'); return; }
    setLoading(true); setError('');
    try {
      await signIn({ email: form.email.trim(), password: form.password });
      navigate(from, { replace: true });
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to message sellers and manage your listings." footer={<>New here? <Link to="/signup" state={{ from }} className="font-semibold text-ink-900 underline">Create an account</Link></>}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        {error && <p role="alert" className="rounded-xl bg-coral/10 p-3 text-sm font-medium text-coral">{error}</p>}
        <Field label="Email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Field label="Password" type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <div className="text-right"><Link to="/forgot-password" className="text-sm font-medium underline">Forgot password?</Link></div>
        <Button type="submit" className="w-full" loading={loading}>Sign in</Button>
      </form>
    </AuthLayout>
  );
}
