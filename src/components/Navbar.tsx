import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { pageLinks, serviceLinks, servicesLink } from '../content/navigation';
import { assetPaths } from '../lib/assets';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setIsOpen(false); setServicesOpen(false); }, [location]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => setIsOpen(false);
    const handlePointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setServicesOpen(false);
      setIsOpen(false);
    };
    desktop.addEventListener('change', handleChange);
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      desktop.removeEventListener('change', handleChange);
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isCurrent = (path: string) => location.pathname === path || location.pathname.startsWith(`${path}/`);
  const topLinkClass = (path: string) =>
    `flex h-full items-center whitespace-nowrap border-b-4 border-t-4 border-t-transparent px-1 text-[0.9375rem] font-medium xl:text-base transition-colors hover:text-blue ${
      isCurrent(path) ? 'border-b-navy text-navy' : 'border-b-transparent'
    }`;

  return (
    <nav ref={navRef} aria-label="Main navigation" className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link to="/" className="shrink-0">
          <img src={assetPaths.brand.logoMark} alt="ADK Co., LTD" width={1640} height={271} className="h-8 w-auto sm:h-9 lg:h-8 xl:h-9" />
        </Link>

        <div className="hidden h-full items-center gap-5 lg:flex xl:gap-8">
          <div
            className="relative flex h-full"
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setServicesOpen(true); }}
            onPointerLeave={(e) => { if (e.pointerType === 'mouse') setServicesOpen(false); }}
          >
            <Link to={servicesLink.to} aria-current={location.pathname === servicesLink.to ? 'page' : undefined} className={topLinkClass(servicesLink.to)}>
              {servicesLink.label}
            </Link>
            <button
              type="button"
              aria-label={servicesLink.label}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={(e) => {
                // Hover already opened it for mouse users; only touch and keyboard toggle.
                const isMouse = (e.nativeEvent as PointerEvent).pointerType === 'mouse';
                setServicesOpen(isMouse || !servicesOpen);
              }}
              className="flex h-full w-8 items-center justify-center hover:text-blue"
            >
              <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            <div id="services-menu" hidden={!servicesOpen} className="absolute left-0 top-full w-[40rem] border border-line bg-white p-6 shadow-[0_18px_40px_-12px_rgb(22_29_56/0.3)]">
              <ul className="grid grid-cols-2 gap-x-8">
                {serviceLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="block py-2.5 leading-snug hover:text-blue hover:underline hover:underline-offset-4">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {pageLinks.map((link) => (
            <Link key={link.to} to={link.to} aria-current={location.pathname === link.to ? 'page' : undefined} className={topLinkClass(link.to)}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/#contact" className="btn btn-primary hidden min-h-11! px-6! py-2! sm:inline-flex">Consultation</Link>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!isOpen} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
        <div className="wrap py-6">
          <ul className="divide-y divide-line border-b border-line text-xl font-semibold">
            <li>
              <Link to={servicesLink.to} aria-current={location.pathname === servicesLink.to ? 'page' : undefined} className="block py-4">{servicesLink.label}</Link>
              <ul className="pb-4 text-base font-normal">
                {serviceLinks.map((link) => (
                  <li key={link.to}><Link to={link.to} className="block py-2.5 leading-snug text-muted">{link.label}</Link></li>
                ))}
              </ul>
            </li>
            {pageLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} aria-current={location.pathname === link.to ? 'page' : undefined} className="block py-4">{link.label}</Link>
              </li>
            ))}
          </ul>
          <Link to="/#contact" className="btn btn-primary mt-6 w-full">Start Project Request</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
