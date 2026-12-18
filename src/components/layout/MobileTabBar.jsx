import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Icon from '../ui/Icon.jsx';

export default function MobileTabBar() {
  const { user } = useAuth();
  const tab = ({ isActive }) => `flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${isActive ? 'text-ink-950' : 'text-ink-500'}`;
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white pb-[env(safe-area-inset-bottom)] sm:hidden" aria-label="Mobile">
      <div className="flex items-end">
        <NavLink to="/" end className={tab}><Icon name="store" />Home</NavLink>
        <NavLink to="/wishlist" className={tab}><Icon name="heart" />Saved</NavLink>
        <NavLink to="/sell" className="flex flex-1 flex-col items-center pb-2 text-[11px] font-semibold text-ink-950">
          <span className="-mt-5 grid h-12 w-12 place-items-center rounded-full bg-brand shadow-card"><Icon name="plus" className="h-6 w-6" /></span>Sell
        </NavLink>
        <NavLink to="/messages" className={tab}><Icon name="message" />Inbox</NavLink>
        <NavLink to={user ? '/account' : '/signin'} className={tab}><Icon name="user" />{user ? 'Account' : 'Sign in'}</NavLink>
      </div>
    </nav>
  );
}
