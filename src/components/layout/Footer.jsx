import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

const cols = [
  ['Campusify', [['/about', 'About us'], ['/faqs', 'FAQs'], ['/contact', 'Contact us']]],
  ['Marketplace', [['/search', 'Browse everything'], ['/sell', 'Sell an item'], ['/safety', 'Safety tips']]],
  ['Legal', [['/privacy', 'Privacy policy'], ['/delete-account', 'Delete account']]],
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink-950 pb-24 pt-12 text-ink-300 sm:pb-12">
      <div className="container-page grid gap-8 sm:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 max-w-xs text-sm">Buy and sell with people on your own campus. No distance, no logistics headaches.</p>
        </div>
        {cols.map(([title, links]) => (
          <div key={title}>
            <h3 className="mb-3 text-sm font-bold text-white">{title}</h3>
            <ul className="space-y-2 text-sm">
              {links.map(([to, label]) => <li key={to}><Link to={to} className="hover:text-brand">{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="container-page mt-10 text-xs text-ink-500">© {new Date().getFullYear()} Campusify. Campusify connects buyers and sellers but does not process payments or deliveries.</p>
    </footer>
  );
}
