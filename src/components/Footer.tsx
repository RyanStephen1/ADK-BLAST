import { Link } from 'react-router-dom';
import { legalLinks, pageLinks } from '../content/navigation';
import { assetPaths } from '../lib/assets';
import OfficeList from './OfficeList';

const linkClass = 'block py-1.5 hover:underline hover:underline-offset-4';

const Footer = () => (
  <footer className="on-dark bg-deep text-white/90">
    <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_2.6fr] lg:gap-16 lg:py-20">
      <div>
        <img src={assetPaths.brand.logoMark} alt="ADK Co., LTD" width={1640} height={271} loading="lazy" className="h-9 w-auto brightness-0 invert" />
        <p className="mt-6 max-w-xs">Surface treatment, piping and steel for heavy industry since 1985.</p>
        <nav aria-label="Footer" className="mt-6">
          <Link to="/services" className={linkClass}>Services</Link>
          {pageLinks.map((link) => <Link key={link.to} to={link.to} className={linkClass}>{link.label}</Link>)}
          <Link to="/#contact" className={linkClass}>Request a quote</Link>
        </nav>
      </div>
      <div>
        <h2 className="text-2xl! text-white">Offices</h2>
        <OfficeList className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2" />
      </div>
    </div>
    <div className="border-t border-white/20">
      <div className="wrap flex flex-col gap-3 py-6 text-[0.9375rem] md:flex-row md:justify-between">
        <p>© ADK Co., LTD. ISO 9001:2015 and ISO 45001:2018.</p>
        <div className="flex gap-6">
          {legalLinks.map((link) => <Link key={link.to} to={link.to} className="hover:underline hover:underline-offset-4">{link.label}</Link>)}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
