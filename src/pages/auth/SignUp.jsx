import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCampus } from '../../context/CampusContext.jsx';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { isEmail, passwordProblem } from '../../lib/format.js';
import { ALL_UNIVERSITIES, universities } from '../../data/universities.js';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import AuthLayout from './AuthLayout.jsx';

export default function SignUp() {
  useDocumentTitle('Create account');
  const { signUp } = useAuth();
  const { university } = useCampus();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/';
  const [params] = useSearchParams();
  const ref = params.get('ref');
  const [form, setForm] = useState({ firstname: '', lastname: '', email: '', mobile: '', university: university === ALL_UNIVERSITIES ? '' : university, password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.firstname.trim()) next.firstname = 'First name is required.';
    if (!isEmail(form.email)) next.email = 'Enter a valid email address.';
    const pw = passwordProblem(form.password);
    if (pw) next.password = pw;
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true); setFormError('');
    try {
      await signUp({ ...form, email: form.email.trim() }, ref);
      navigate(from, { replace: true });
    } catch (err) { setFormError(err.message); } finally { setLoading(false); }
  };

  return (
    <AuthLayout title="Join Campusify" subtitle="It’s free. Start buying and selling on your campus." footer={<>Already have an account? <Link to="/signin" state={{ from }} className="font-semibold text-ink-900 underline">Sign in</Link></>}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        {formError && <p role="alert" className="rounded-xl bg-coral/10 p-3 text-sm font-medium text-coral">{formError}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" autoComplete="given-name" value={form.firstname} onChange={set('firstname')} error={errors.firstname} />
          <Field label="Last name" autoComplete="family-name" value={form.lastname} onChange={set('lastname')} />
        </div>
        <Field label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
        <Field label="Phone number" inputMode="tel" autoComplete="tel" value={form.mobile} onChange={set('mobile')} hint="Buyers use this to reach you." />
        <Field as="select" label="Your campus" value={form.university} onChange={set('university')}>
          <option value="">Select your school</option>
          {universities.filter((u) => u !== ALL_UNIVERSITIES).map((u) => <option key={u}>{u}</option>)}
        </Field>
        <Field label="Password" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} error={errors.password} hint="At least 8 characters." />
        <Button type="submit" className="w-full" loading={loading}>Create account</Button>
        <p className="text-center text-xs text-ink-500">By joining you agree to our <Link to="/privacy" className="underline">Privacy Policy</Link>.</p>
      </form>
    </AuthLayout>
  );
}
