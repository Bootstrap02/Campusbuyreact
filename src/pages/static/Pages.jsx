import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext.jsx';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { endpoints } from '../../lib/api.js';
import { SUPPORT_EMAIL, SUPPORT_PHONES } from '../../lib/config.js';
import { isEmail } from '../../lib/format.js';
import { privacySections } from '../../data/privacy.js';
import Button from '../../components/ui/Button.jsx';
import Field from '../../components/ui/Field.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';

const Wrap = ({ children }) => <div className="container-page max-w-3xl py-8">{children}</div>;

export function About() {
  useDocumentTitle('About us');
  return (
    <Wrap>
      <PageHeader title="About Campusify" />
      <div className="card space-y-4 p-6 text-ink-700">
        <p>Campusify is a campus marketplace that helps students and campus businesses buy and sell conveniently, right where they live and study.</p>
        <p>Instead of dealing with long distances, shipping delays and untrusted strangers, you trade with people on your own campus: meet, inspect, and pay face to face.</p>
        <p>Whether you’re clearing out a room, running a small business, or hunting for a bargain, Campusify gives you a simple, safe place to do it.</p>
        <Button to="/search">Start browsing</Button>
      </div>
    </Wrap>
  );
}

const faqs = [
  ['How do I sell something?', 'Create a free account, tap Sell, add photos and details, and publish. Buyers on your campus can message or call you straight away.'],
  ['How do I buy something?', 'Search or browse, open a listing, and message the seller. Agree a meeting place on campus, inspect the item, then pay in person.'],
  ['Does Campusify handle payments or delivery?', 'No. Campusify connects buyers and sellers. Payment and hand-over happen directly between you, so always meet in a safe public spot.'],
  ['How do I stay safe?', 'Meet in public campus areas, inspect before you pay, never send money in advance, and report suspicious listings to support.'],
  ['I forgot my password.', 'Use “Forgot password” on the sign-in page. We’ll email you a link that’s valid for 30 minutes.'],
  ['How do I delete my account?', 'Go to My account and choose Delete account. Your profile and listings are removed permanently.'],
];

export function Faqs() {
  useDocumentTitle('FAQs');
  return (
    <Wrap>
      <PageHeader title="Frequently asked questions" />
      <div className="space-y-3">
        {faqs.map(([q, a]) => (
          <details key={q} className="card group p-4">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">{q}</summary>
            <p className="mt-2 text-sm text-ink-700">{a}</p>
          </details>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-500">Still stuck? <Link to="/contact" className="underline">Contact us</Link>.</p>
    </Wrap>
  );
}

export function Safety() {
  useDocumentTitle('Safety tips');
  const tips = ['Meet in a busy, public place on campus, preferably in daylight.', 'Inspect the item and test it before you pay.', 'Never send money or “deposits” before seeing the item.', 'Be wary of deals that look too good to be true.', 'Tell a friend where you’re going, or bring one along.', 'Report suspicious listings or messages to support right away.'];
  return (
    <Wrap>
      <PageHeader title="Safety tips" subtitle="Simple habits that keep every trade smooth." />
      <ul className="card space-y-3 p-6">{tips.map((t) => <li key={t} className="flex gap-3 text-sm"><span className="text-teal">✔</span>{t}</li>)}</ul>
    </Wrap>
  );
}

export function Contact() {
  useDocumentTitle('Contact us');
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Tell us your name.';
    if (!isEmail(form.email)) next.email = 'Enter a valid email.';
    if (form.message.trim().length < 10) next.message = 'Write a few words so we can help.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try { await endpoints.contact(form); toast.success('Message sent. We’ll be in touch.'); setForm({ name: '', email: '', message: '' }); }
    catch (err) { toast.error(err.message); } finally { setLoading(false); }
  };

  return (
    <Wrap>
      <PageHeader title="Contact us" subtitle={`${SUPPORT_EMAIL} · ${SUPPORT_PHONES.join(' · ')}`} />
      <form onSubmit={submit} className="card space-y-4 p-6" noValidate>
        <Field label="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
        <Field label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
        <Field as="textarea" label="Message" value={form.message} maxLength={4000} onChange={(e) => setForm({ ...form, message: e.target.value })} error={errors.message} />
        <Button type="submit" loading={loading}>Send message</Button>
      </form>
    </Wrap>
  );
}

export function Privacy() {
  useDocumentTitle('Privacy policy');
  return (
    <Wrap>
      <PageHeader title="Privacy policy" />
      <div className="card space-y-5 p-6 text-sm text-ink-700">
        {privacySections.map((s, i) => (
          <section key={i}>
            {s.heading && <h2 className="mb-1 text-base font-bold text-ink-900">{s.heading}</h2>}
            {s.paragraphs.map((p, n) => <p key={n} className="mb-2">{p}</p>)}
          </section>
        ))}
      </div>
    </Wrap>
  );
}

export function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <Wrap>
      <div className="py-16 text-center">
        <p className="text-6xl font-extrabold text-brand-deep">404</p>
        <h1 className="mt-2 text-2xl font-extrabold">We can’t find that page</h1>
        <p className="mt-2 text-ink-500">It may have moved or no longer exists.</p>
        <Button to="/" className="mt-6">Back to home</Button>
      </div>
    </Wrap>
  );
}
