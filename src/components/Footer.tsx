import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { quickLinks } from '../content/navigation';
import { assetPaths } from '../lib/assets';
import OfficeList from './OfficeList';

const Footer = () => {
  const yearRef = useRef<HTMLSpanElement>(null);

  // Pages are built ahead of time, so the year in the HTML can be out of date by the time it is viewed.
  useEffect(() => {
    if (yearRef.current) yearRef.current.textContent = String(new Date().getFullYear());
  }, []);

  return (
    <footer className="on-dark bg-deep text-white/90">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_2.2fr] lg:gap-14 lg:py-20">
        <div>
          <img src={assetPaths.brand.logoMark} alt="ADK Co., LTD" width={1640} height={271} loading="lazy" className="h-9 w-auto brightness-0 invert" />
          <p className="mt-6 max-w-sm">
            A global industrial services provider specializing in high-precision engineering, infrastructure maintenance, and maritime operations across international jurisdictions.
          </p>
        </div>
        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="text-xl! text-white">Quick Links</h2>
          <ul className="mt-4">
            {quickLinks.map((link) => (
              <li key={link.to}><Link to={link.to} className="block py-1.5 hover:underline hover:underline-offset-4">{link.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="text-xl! text-white">Global Operations</h2>
          <OfficeList className="mt-5 grid gap-x-8 gap-y-8 sm:grid-cols-2" />
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.9375rem] md:flex-row md:justify-between">
          <p>Copyright <span ref={yearRef} suppressHydrationWarning>{new Date().getFullYear()}</span> ADK Co., LTD. All Rights Reserved.</p>
          <ul aria-label="Certifications" className="flex flex-wrap gap-x-6">
            <li>ISO 9001:2015</li>
            <li>ISO 45001:2018</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
