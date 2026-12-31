import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFoundPage = () => (
  <div className="wrap flex min-h-[65svh] flex-col items-start justify-center py-20">
    <SEO title="Page Not Found | ADK Co., LTD." description="The page you are looking for could not be found." path="/404" noIndex />
    <h1>We can't find that page</h1>
    <p className="mt-5 max-w-lg text-lg text-muted">It may have moved, or the address may have a typo.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Link to="/" className="btn btn-primary">Go to the homepage</Link>
      <Link to="/services" className="btn btn-outline">See our services</Link>
    </div>
  </div>
);

export default NotFoundPage;
