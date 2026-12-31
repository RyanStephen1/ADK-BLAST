import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFoundPage = () => (
  <section className="flex min-h-[80svh] items-center bg-on-background pb-20 pt-32 text-white">
    <SEO
      title="Page Not Found | ADK Co., LTD."
      description="The page you are looking for could not be found."
      path="/404"
      noIndex
    />
    <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 md:px-8 xl:px-10">
      <span className="label-md mb-6 block text-accent">Error 404</span>
      <h1 className="mb-8 text-4xl font-extrabold uppercase italic leading-[0.9] tracking-tight sm:text-5xl md:text-7xl">
        Page <br /><span className="text-white/60">Not Found.</span>
      </h1>
      <p className="mb-10 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
        The page may have moved or no longer exists.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="label-sm inline-flex min-h-12 items-center justify-center bg-primary px-8 py-4 text-white transition-colors hover:bg-white hover:text-on-background">
          Back to Home
        </Link>
        <Link to="/services" className="label-sm inline-flex min-h-12 items-center justify-center bg-white/10 px-8 py-4 text-white transition-colors hover:bg-white hover:text-on-background">
          Our Capabilities
        </Link>
      </div>
    </div>
  </section>
);

export default NotFoundPage;
