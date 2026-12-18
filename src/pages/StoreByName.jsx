import { Navigate, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints } from '../lib/api.js';
import { ErrorState, PageLoader } from '../components/ui/Feedback.jsx';

/** Keeps old /webstore/:name links working by resolving the name to a store id. */
export default function StoreByName() {
  const { name } = useParams();
  const { data, loading, error } = useFetch(() => endpoints.storeByName(name), [name]);
  if (loading) return <PageLoader />;
  if (error) return <ErrorState error={{ message: 'We could not find that store.' }} />;
  return <Navigate to={`/store/${data._id}`} replace />;
}
