import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFoundPage = () => (
  <div className="wrap flex min-h-[65svh] flex-col items-start justify-center py-20">
    <SEO title="Page Not Found | ADK Co., LTD." description="The page you are looking for could not be found." path="/404" noIndex />
    <p className="kicker">Error 404</p>
    <h1>Page Not Found.</h1>
    <p className="mt-5 max-w-lg text-lg text-muted">The page may have moved or no longer exists.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Link to="/" className="btn btn-primary">Back to Home</Link>
      <Link to="/services" className="btn btn-outline">Our Capabilities</Link>
    </div>
  </div>
);

export default NotFoundPage;
