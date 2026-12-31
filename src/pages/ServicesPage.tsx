import { useEffect } from 'react';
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

  // Older links used /services?id=04
  useEffect(() => {
    const legacyId = Number(new URLSearchParams(search).get('id'));
    const service = serviceCategories[legacyId - 1];
    if (service) navigate(`/services#${service.id}`, { replace: true });
  }, [search, navigate]);

  return (
    <>
      <SEO
        title="Industrial Engineering Services in Jubail, KSA | ADK Co., LTD."
        description="ADK Co., LTD. offers specialized industrial engineering services and products in Jubail, KSA, including Surface Preparation, Piping Systems, Structural Steel, Insulation, and Electromechanical solutions."
        path="/services"
      />
      <PageHeader
        title="Services"
        intro="Eight lines of work for shipyards, refineries and power plants. Use us for one, or let us carry the job from preparation to commissioning."
        image={assetPaths.headers.pipeRun}
      />

      <div className="wrap band lg:grid lg:grid-cols-[15rem_1fr] lg:gap-20">
        <nav aria-label="Services on this page" className="mb-14 border-b border-line pb-8 lg:mb-0 lg:border-0 lg:pb-0">
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:sticky lg:top-28 lg:block">
            {serviceCategories.map((service) => (
              <li key={service.id}>
                <Link to={`#${service.id}`} className="block py-2 leading-snug text-muted hover:text-blue hover:underline hover:underline-offset-4">{service.title}</Link>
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
                    Request a quote<span className="sr-only"> for {service.title}</span>
                  </Link>
                </div>
                <div className="border-t border-line">
                  {service.features.map((feature) => (
                    <details key={feature.name} className="group border-b border-line">
                      <summary className="flex list-none items-center justify-between gap-4 py-4 font-semibold hover:text-blue [&::-webkit-details-marker]:hidden">
                        {feature.name}
                        <Plus size={20} aria-hidden="true" className="shrink-0 text-blue transition-transform group-open:rotate-45" />
                      </summary>
                      <div className="pb-6 pr-8 text-muted">
                        <p>{feature.detail}</p>
                        <Link to={getRfqLink(service.title, feature.name)} className="link mt-3 inline-block py-1">
                          Request a quote for this<span className="sr-only">: {feature.name}</span>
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
