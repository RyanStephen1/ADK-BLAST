import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ResponsiveImage from '../components/ResponsiveImage';
import SEO from '../components/SEO';
import { serviceCategories } from '../content/services';
import { assetPaths } from '../lib/assets';
import { getRfqLink } from '../lib/contact';

const ServicesPage = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const [currentId, setCurrentId] = useState<string>();

  // Older links used /services?id=04
  useEffect(() => {
    const legacyId = Number(new URLSearchParams(search).get('id'));
    const service = serviceCategories[legacyId - 1];
    if (service) navigate(`/services#${service.id}`, { replace: true });
  }, [search, navigate]);

  // Mark the section being read in the side menu.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrentId(entry.target.id)),
      { rootMargin: '-25% 0px -65% 0px' },
    );
    serviceCategories.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SEO
        title="Industrial Engineering Services in Jubail, KSA | ADK Co., LTD."
        description="ADK Co., LTD. offers specialized industrial engineering services and products in Jubail, KSA, including Surface Preparation, Piping Systems, Structural Steel, Insulation, and Electromechanical solutions."
        keywords="industrial services Jubail, engineering services KSA, surface preparation Saudi Arabia, piping systems Jubail, structural steel KSA"
        path="/services"
      />
      <PageHeader
        kicker="Technical Expertise"
        title="Industrial Capabilities."
        intro="Providing specialized engineering solutions across the global maritime and industrial infrastructure landscapes since 1985."
        image={assetPaths.headers.pipeRun}
      />

      <div className="wrap band lg:grid lg:grid-cols-[15rem_1fr] lg:gap-20">
        <nav aria-label="Industrial Capabilities" className="mb-14 border-b border-line pb-8 lg:mb-0 lg:border-0 lg:pb-0">
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:sticky lg:top-28 lg:block">
            {serviceCategories.map((service) => (
              <li key={service.id}>
                <Link
                  to={`#${service.id}`}
                  aria-current={service.id === currentId ? 'location' : undefined}
                  className="block py-2 leading-snug text-muted transition-colors hover:text-blue lg:border-l-2 lg:border-line lg:py-2.5 lg:pl-5 lg:hover:border-blue lg:aria-[current]:border-navy lg:aria-[current]:text-navy"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-20 lg:space-y-28">
          {serviceCategories.map((service, index) => (
            <section key={service.id} id={service.id}>
              <ResponsiveImage
                asset={service.img}
                alt=""
                sizes="(min-width: 1024px) 60vw, 100vw"
                loading={index === 0 ? 'eager' : 'lazy'}
                className="aspect-[16/9] w-full object-cover lg:aspect-[21/9]"
              />
              <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_1.15fr] xl:gap-14">
                <div>
                  <h2 className="text-[clamp(1.625rem,2.4vw,2.125rem)]!">{service.title}</h2>
                  <p className="mt-4 text-muted">{service.description}</p>
                  <Link to={getRfqLink(service.title)} className="btn btn-outline mt-6">
                    Get A Quote<span className="sr-only"> for {service.title}</span>
                  </Link>
                </div>
                <div>
                  <h3 className="border-b border-line pb-4 text-base! text-blue">Technical Scope</h3>
                  {service.features.map((feature) => (
                    <details key={feature.name} className="group border-b border-line">
                      <summary className="flex list-none items-center justify-between gap-4 py-4 font-semibold hover:text-blue [&::-webkit-details-marker]:hidden">
                        {feature.name}
                        <Plus size={20} aria-hidden="true" className="shrink-0 text-blue transition-transform group-open:rotate-45" />
                      </summary>
                      <div className="pb-6 pr-8 text-muted">
                        <p>{feature.detail}</p>
                        <Link to={getRfqLink(service.title, feature.name)} className="link mt-3 inline-block py-1">
                          Get A Quote<span className="sr-only"> for {feature.name}</span>
                        </Link>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
};

export default ServicesPage;
