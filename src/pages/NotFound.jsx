import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';

export default function NotFound() {
  return (
    <PageLayout title="Page not found" subtitle="The page you are looking for does not exist.">
      <p>Sorry, we could not find that page. Try the menu above, or go back to the <Link to="/" style={{ color: '#0a63b1' }}>home page</Link>.</p>
    </PageLayout>
  );
}

