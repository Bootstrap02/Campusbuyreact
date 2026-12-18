import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { endpoints } from '../../lib/api.js';
import { isEmail } from '../../lib/format.js';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import AuthLayout from './AuthLayout.jsx';

export default function ForgotPassword() {
  useDocumentTitle('Forgot password');
  const [email, setEmail] = useState('');
  const [state, setState] = useState({ loading: false, done: false, error: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) { setState({ loading: false, done: false, error: 'Enter a valid email address.' }); return; }
    setState({ loading: true, done: false, error: '' });
    try { await endpoints.forgotPassword(email.trim()); setState({ loading: false, done: true, error: '' }); }
    catch (err) { setState({ loading: false, done: false, error: err.message }); }
  };

  return (
    <AuthLayout title="Reset your password" subtitle="We’ll email you a link that works for 30 minutes." footer={<Link to="/signin" className="font-semibold text-ink-900 underline">Back to sign in</Link>}>
      {state.done ? (
        <p role="status" className="rounded-xl bg-teal/10 p-4 text-sm">If an account exists for <strong>{email}</strong>, a reset link is on its way. Check your inbox (and spam folder).</p>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <Field label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={state.error} />
          <Button type="submit" className="w-full" loading={state.loading}>Send reset link</Button>
        </form>
      )}
    </AuthLayout>
  );
}
