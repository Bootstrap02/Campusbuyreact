import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCampus } from '../../context/CampusContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import Avatar from '../ui/Avatar.jsx';
import Icon from '../ui/Icon.jsx';
import UniversityPicker from '../ui/UniversityPicker.jsx';
import Logo from './Logo.jsx';

function SearchBar({ className = '' }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search');
  };
  return (
    <form onSubmit={submit} role="search" className={`relative ${className}`}>
      <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="input !rounded-full !bg-white pl-10"
        placeholder="Search phones, laptops, textbooks…"
        aria-label="Search products"
      />
    </form>
  );
}

function AccountMenu() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const items = [
    ['/account', 'My account'],
    ['/my-listings', 'My listings'],
    ['/wishlist', 'Wishlist'],
    ['/messages', 'Messages'],
    ['/referrals', 'Referrals'],
  ];

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 rounded-full p-1 hover:bg-ink-100/60" aria-haspopup="menu" aria-expanded={open}>
        <Avatar user={user} />
      </button>
      {open && (
        <div className="card absolute right-0 z-50 mt-2 w-52 overflow-hidden p-1.5" role="menu">
          <div className="border-b border-ink-100 px-3 py-2">
            <p className="truncate text-sm font-bold">{user.firstname} {user.lastname}</p>
            <p className="truncate text-xs text-ink-500">{user.email}</p>
          </div>
          {items.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-brand-soft" role="menuitem">{label}</Link>
          ))}
          <button
            onClick={async () => { setOpen(false); await signOut(); navigate('/'); }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-coral hover:bg-coral/10"
            role="menuitem"
          >
            <Icon name="logout" className="h-4 w-4" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { user } = useAuth();
  const { university } = useCampus();
  const { setUniversity } = useCampus();
  const wishlist = useWishlist();
  const [picker, setPicker] = useState(false);
  const { pathname } = useLocation();
  const short = university.split(',')[0];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink-100/70 bg-cream/90 backdrop-blur">
        <div className="container-page flex h-16 items-center gap-3">
          <Logo />
          <button onClick={() => setPicker(true)} className="chip hidden max-w-[12rem] gap-1.5 hover:border-ink-300 sm:inline-flex" title="Change campus">
            <Icon name="pin" className="h-3.5 w-3.5" /><span className="truncate">{short}</span>
          </button>
          <SearchBar className="hidden flex-1 md:block" />
          <nav className="ml-auto flex items-center gap-1" aria-label="Main">
            <NavLink to="/wishlist" className="btn-ghost relative hidden !px-3 sm:inline-flex" aria-label="Wishlist">
              <Icon name="heart" />
              {wishlist.ids.size > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-coral" />}
            </NavLink>
            <NavLink to="/messages" className="btn-ghost hidden !px-3 sm:inline-flex" aria-label="Messages"><Icon name="message" /></NavLink>
            <Link to="/sell" className="btn-primary hidden sm:inline-flex"><Icon name="plus" className="h-4 w-4" /> Sell</Link>
            {user ? <AccountMenu /> : (
              <>
                <Link to="/signin" state={{ from: pathname }} className="btn-ghost">Sign in</Link>
                <Link to="/signup" className="btn-dark hidden sm:inline-flex">Join free</Link>
              </>
            )}
          </nav>
        </div>
        <div className="container-page flex items-center gap-2 pb-3 md:hidden">
          <button onClick={() => setPicker(true)} className="chip shrink-0" aria-label="Change campus"><Icon name="pin" className="h-3.5 w-3.5" /></button>
          <SearchBar className="flex-1" />
        </div>
      </header>
      <UniversityPicker open={picker} onClose={() => setPicker(false)} onSelect={setUniversity} current={university} />
    </>
  );
}
