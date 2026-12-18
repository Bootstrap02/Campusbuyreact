import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import { PageLoader } from './components/ui/Feedback.jsx';
import Home from './pages/Home.jsx';

const Search = lazy(() => import('./pages/Search.jsx'));
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'));
const SignIn = lazy(() => import('./pages/auth/SignIn.jsx'));
const SignUp = lazy(() => import('./pages/auth/SignUp.jsx'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword.jsx'));
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword.jsx'));
const SellForm = lazy(() => import('./pages/sell/SellForm.jsx'));
const MyListings = lazy(() => import('./pages/sell/MyListings.jsx'));
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'));
const Messages = lazy(() => import('./pages/Messages.jsx'));
const Account = lazy(() => import('./pages/Account.jsx'));
const Referrals = lazy(() => import('./pages/Referrals.jsx'));
const Store = lazy(() => import('./pages/Store.jsx'));
const StoreByName = lazy(() => import('./pages/StoreByName.jsx'));
const named = (key) => lazy(() => import('./pages/static/Pages.jsx').then((m) => ({ default: m[key] })));
const About = named('About'); const Faqs = named('Faqs'); const Contact = named('Contact');
const Privacy = named('Privacy'); const Safety = named('Safety'); const NotFound = named('NotFound');

// Old URLs from the previous app keep working
const SignupLink = () => <Navigate to={`/signup?ref=${useParams().id}`} replace />;
const OldProduct = () => <Navigate to={`/product/${useParams().id}`} replace />;

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* auth screens have their own full-page layout */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/resetpassword" element={<ResetPassword />} />

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="store/:id" element={<Store />} />
          <Route path="webstore/:name" element={<StoreByName />} />
          <Route path="about" element={<About />} />
          <Route path="faqs" element={<Faqs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="safety" element={<Safety />} />

          <Route element={<ProtectedRoute />}>
            <Route path="sell" element={<SellForm />} />
            <Route path="sell/:id" element={<SellForm />} />
            <Route path="my-listings" element={<MyListings />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:id" element={<Messages />} />
            <Route path="account" element={<Account />} />
            <Route path="referrals" element={<Referrals />} />
            <Route path="delete-account" element={<Navigate to="/account#danger" replace />} />
          </Route>

          <Route path="signuplink/:id" element={<SignupLink />} />
          <Route path="productpage/:id" element={<OldProduct />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
