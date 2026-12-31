import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import ContactForm from '../components/ContactForm';
import ResponsiveImage from '../components/ResponsiveImage';
import SEO from '../components/SEO';
import { historyEngagements } from '../content/history';
import { companyFacts, homePartnerLogos, homeValues } from '../content/home';
import { offices } from '../content/navigation';
import { serviceCategories } from '../content/services';
import { assetPaths } from '../lib/assets';

const heroImage = assetPaths.services.surfacePreparation;
const mainOffice = offices.find((office) => office.name === 'Saudi Arabia')!;

const HomePage = () => {
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <>
      <SEO
        title="ADK Co., LTD | Industrial Engineering Services & Products in Jubail, KSA"
        description="Surface treatment, piping, structural steel and maintenance for shipyards, refineries and power plants. Based in Jubail, KSA, with offices in Korea, the Philippines and Bahrain. Since 1985."
        path="/"
      />
      <Head>
        <link rel="preload" as="image" href={heroImage.src} imageSrcSet={heroImage.srcSet} imageSizes="(min-width: 1024px) 80vw, 100vw" fetchPriority="high" />
      </Head>

      <section className="relative overflow-hidden">
        <div className="stripe-frame h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
          <ResponsiveImage
            asset={heroImage}
            alt="Two workers abrasive blasting a rusted steel tank, leaving a patch of clean bare metal"
            sizes="(min-width: 1024px) 80vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="stripe-cut object-[52%_50%]"
          />
        </div>
        <div className="wrap relative flex items-center py-10 lg:min-h-[min(46rem,calc(100svh-9rem))] lg:py-20">
          <div className="lg:max-w-[43%]">
            <h1 className="lg:text-[clamp(2.5rem,3.9vw,3.625rem)]!">Surface treatment, piping and steel for heavy industry</h1>
            <p className="mt-6 max-w-[30rem] text-lg text-muted lg:text-xl">
              ADK has prepared, coated, built and maintained ships, refineries and power plants since 1985.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/#contact" className="btn btn-primary">Request a quote</Link>
              <Link to="/services" className="btn btn-outline bg-white">See our services</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="ADK in numbers" className="bg-navy text-white">
        <dl className="wrap grid grid-cols-2 gap-x-8 gap-y-8 py-10 sm:grid-cols-3 lg:flex lg:justify-between lg:py-12">
          {companyFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 max-w-[11rem] text-[0.9375rem] leading-snug text-white/85">{fact.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight [font-stretch:112%] lg:text-4xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="max-w-2xl">Eight services, from bare metal to handover</h2>
          <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <ul className="border-t border-line">
              {serviceCategories.map((service, index) => (
                <li key={service.id} className="border-b border-line">
                  <Link
                    to={`/services#${service.id}`}
                    onPointerEnter={() => setActiveService(index)}
                    onFocus={() => setActiveService(index)}
                    className="group flex items-center gap-5 py-5"
                  >
                    <ResponsiveImage asset={service.img} alt="" sizes="96px" className="h-20 w-24 shrink-0 object-cover lg:hidden" />
                    <span className="flex-1">
                      <span className="block text-lg font-semibold leading-snug group-hover:text-blue group-focus-visible:text-blue lg:text-xl">{service.title}</span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{service.summary}</span>
                    </span>
                    <ArrowRight size={22} aria-hidden="true" className="hidden shrink-0 text-blue opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden lg:block" aria-hidden="true">
              <div className="relative h-full overflow-hidden bg-steel">
                <ResponsiveImage asset={assetPaths.headers.fireproofing} alt="" sizes="75vw" className="absolute inset-0 h-full w-full object-cover object-[35%_50%]" />
                {serviceCategories.map((service, index) => (
                  <ResponsiveImage
                    key={service.id}
                    asset={service.img}
                    alt=""
                    sizes="75vw"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${index === activeService ? 'opacity-100' : 'opacity-0'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-steel">
        <div className="lg:grid lg:grid-cols-2">
          <ResponsiveImage
            asset={assetPaths.headers.shipHull}
            alt="Worker spray-coating the underside of a ship in dry dock"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-72 w-full object-cover sm:h-96 lg:h-full"
          />
          <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-14 lg:py-24 lg:pl-16">
            <div className="max-w-xl">
              <h2>Current projects</h2>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {historyEngagements.map((engagement) => (
                  <li key={engagement.id} className="py-6">
                    <h3>{engagement.name}</h3>
                    <p className="mt-2 text-muted">{engagement.summary}</p>
                  </li>
                ))}
              </ul>
              <Link to="/history" className="link mt-8 inline-block py-2">See our history since 1985</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2>Companies we have worked with</h2>
            <Link to="/partners" className="link shrink-0 py-2">See what we did for each</Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-5">
            {homePartnerLogos.map((logo) => (
              <li key={logo.name} className="flex h-32 items-center justify-center bg-white p-5 lg:h-40">
                <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-[clamp(4rem,8vw,7.5rem)]">
        <div className="wrap">
          <h2>What we hold ourselves to</h2>
          <dl className="mt-10 grid gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-6 lg:grid-cols-5">
            {homeValues.map((value, index) => (
              <div key={value.title} className={`${index < 3 ? 'sm:col-span-2' : 'sm:col-span-3'} lg:col-span-1`}>
                <dt className="text-lg font-semibold">{value.title}</dt>
                <dd className="mt-1 text-muted">{value.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20! bg-steel">
        <div className="wrap grid gap-10 py-[clamp(3.5rem,7vw,6.5rem)] lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            <h2>Request a quote</h2>
            <p className="mt-5 max-w-sm text-lg text-muted">Tell us about the job and attach a drawing if you have one. Our engineers will reply by email.</p>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="font-semibold">Email</dt>
                <dd><a href="mailto:sales@adknprotech.com" className="link inline-block py-1">sales@adknprotech.com</a></dd>
              </div>
              <div>
                <dt className="font-semibold">Phone</dt>
                <dd><a href={`tel:${mainOffice.phone?.replace(/[^+\d]/g, '')}`} className="link inline-block py-1">{mainOffice.phone}</a></dd>
              </div>
              <div>
                <dt className="font-semibold">Office</dt>
                <dd className="mt-1 max-w-[17rem] text-muted">{mainOffice.address}</dd>
              </div>
            </dl>
          </div>
          <div className="bg-white p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
