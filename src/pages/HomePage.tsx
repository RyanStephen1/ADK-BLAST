import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import ContactForm from '../components/ContactForm';
import ResponsiveImage from '../components/ResponsiveImage';
import SEO from '../components/SEO';
import { homeCompetencies, homePartnerLogos, homeValues } from '../content/home';
import { assetPaths } from '../lib/assets';

const heroImage = assetPaths.services.surfacePreparation;

const stats = [
  { value: '40+', label: 'Years of Leadership' },
  { value: '350+', label: 'Completed Projects' },
  { value: '100%', label: 'Safety Record' },
];

const HomePage = () => (
  <>
    <SEO
      title="ADK Co., LTD | Industrial Engineering Services & Products in Jubail, KSA"
      description="Top industrial services provider in Jubail, KSA. Specializing in precision engineering, infrastructure maintenance, surface treatment, and industrial products since 1985."
      keywords="industrial services Jubail, engineering products KSA, surface treatment Saudi Arabia, maritime excellence Jubail, ADK Jubail"
      path="/"
    />
    <Head>
      <link rel="preload" as="image" href={heroImage.src} imageSrcSet={heroImage.srcSet} imageSizes="(min-width: 1024px) 80vw, 100vw" fetchPriority="high" />
    </Head>

    <section className="relative overflow-hidden">
      <div className="stripe-frame h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        <ResponsiveImage
          asset={heroImage}
          alt=""
          sizes="(min-width: 1024px) 80vw, 100vw"
          loading="eager"
          fetchPriority="high"
          className="stripe-cut object-[52%_50%]"
        />
      </div>
      <div className="wrap relative flex items-center py-10 lg:min-h-[min(48rem,calc(100svh-8rem))] lg:py-16">
        <div className="lg:max-w-[43%]">
          <p className="kicker">Engineering Excellence since 1985</p>
          <h1 className="text-[clamp(2.75rem,5.4vw,5.25rem)]! leading-none!">Industrial Precision. <br />Global Trust.</h1>
          <p className="mt-6 max-w-[30rem] text-lg text-muted">
            Defining the standard of reliability in maritime and heavy industrial sectors through architectural precision and engineering foresight.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/services" className="btn btn-primary">Our Capabilities</Link>
            <Link to="/history" className="btn btn-outline bg-white">Our Journey</Link>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-navy text-white">
      <dl className="wrap grid grid-cols-3 gap-4 py-10 sm:gap-8 lg:py-12">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-[0.9375rem] leading-snug text-white/90 sm:text-base">{stat.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight [font-stretch:112%] sm:text-4xl lg:text-6xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="band">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="kicker">EST. 1985 / BUSAN KOREA</p>
          <h2 className="text-[clamp(2.25rem,4.4vw,4rem)]! leading-[1.04]!">Forty Years of Industrial Precision.</h2>
        </div>
        <div className="lg:pt-10">
          <p className="text-lg lg:text-xl">
            ADK Co., LTD. has redefined the standards of global marine engineering through four decades of rigorous technical advancement and field-tested reliability.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-line pt-8">
            <div>
              <dt className="font-semibold text-blue">Global Reach</dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight [font-stretch:112%] lg:text-4xl">13+</dd>
              <dd className="mt-1 leading-snug text-muted">Nations Reached For Projects</dd>
            </div>
            <div>
              <dt className="font-semibold text-blue">Infrastructure</dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight [font-stretch:112%] lg:text-4xl">50K SQM</dd>
              <dd className="mt-1 leading-snug text-muted">Fabrication Capacity</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section className="bg-steel">
      <div className="lg:grid lg:grid-cols-2">
        <ResponsiveImage
          asset={assetPaths.headers.shipHull}
          alt=""
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-72 w-full object-cover sm:h-96 lg:h-full"
        />
        <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-14 lg:py-24 lg:pl-16">
          <div className="max-w-xl">
            <h2>A Global Cornerstone in Marine/Oil&nbsp;&&nbsp;Gas Engineering</h2>
            <div className="mt-6 space-y-4 text-muted">
              <p>Our specialized shipyard operations and surface treatment solutions are built on the rigorous standards required for massive-scale maritime infrastructure.</p>
              <p>Strategically located in South Korea, Jubail (Saudi Arabia), and the Philippines, ADK delivers rapid-response industrial products and solutions worldwide.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className="btn btn-outline">Technical Services</Link>
              <Link to="/#contact" className="btn btn-primary">Get a Quote</Link>
            </div>
            <p className="mt-10 flex items-center gap-5 border-t border-line pt-8">
              <span className="text-5xl font-semibold leading-none tracking-tight text-navy [font-stretch:112%]">40+</span>
              <span className="max-w-[13rem] leading-snug">Years of verified engineering excellence</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="band">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <p className="kicker">Technical Prowess</p>
            <h2>Industrial Prowess <br />at Global Scale.</h2>
          </div>
          <p className="text-lg text-muted">
            Our integrated approach combines field-tested delivery, disciplined execution, and specialized engineering expertise across every major service line.
          </p>
        </div>
        <ul className="mt-10 border-t border-line sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:border-0 lg:mt-14 lg:grid-cols-4">
          {homeCompetencies.map((service) => (
            <li key={service.id} className="group relative flex gap-4 border-b border-line py-6 sm:flex-col sm:gap-5 sm:border-0 sm:py-0">
              <div className="h-20 w-20 shrink-0 overflow-hidden bg-steel sm:aspect-[4/3] sm:h-auto sm:w-full">
                <ResponsiveImage
                  asset={service.img}
                  alt=""
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 60vw, 140px"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col items-start">
                <h3 className="group-hover:text-blue">{service.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-normal text-muted">{service.desc}</p>
                <Link
                  to={`/services#${service.id}`}
                  className="mt-3 inline-flex items-center gap-2 font-semibold text-blue after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4 sm:mt-auto sm:pt-4"
                >
                  Learn More<span className="sr-only"> about {service.title}</span>
                  <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="pb-[clamp(4rem,8vw,7.5rem)]">
      <div className="wrap">
        <p className="kicker">Strategic Alliances</p>
        <h2>Global Partners</h2>
        <ul className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-5">
          {homePartnerLogos.map((logo) => (
            <li key={logo.name} className="flex h-32 items-center justify-center bg-white p-5 lg:h-40 lg:px-9 lg:py-7">
              <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="on-dark bg-navy text-white">
      <div className="wrap band">
        <p className="kicker">The ADK Standard</p>
        <h2>Core Values.</h2>
        <dl className="mt-10 grid gap-8 border-t border-white/30 pt-8 sm:grid-cols-6 lg:grid-cols-5">
          {homeValues.map((value, index) => (
            <div key={value.title} className={`${index < 3 ? 'sm:col-span-2' : 'sm:col-span-3'} lg:col-span-1`}>
              <dt className="text-lg font-semibold">{value.title}</dt>
              <dd className="mt-2 text-white/85">{value.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="contact" className="scroll-mt-20! bg-steel">
      <div className="wrap grid gap-10 py-[clamp(3.5rem,7vw,6.5rem)] lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker">Get in Touch</p>
          <h2>Initiate Your Technical Project.</h2>
          <p className="mt-5 max-w-sm text-lg text-muted">
            Discuss your complex engineering requirements with our senior consultants and receive a comprehensive strategic proposal.
          </p>
          <dl className="mt-8 space-y-5">
            <div>
              <dt className="font-semibold">Email Us</dt>
              <dd><a href="mailto:sales@adknprotech.com" className="link inline-block py-1">sales@adknprotech.com</a></dd>
            </div>
            <div>
              <dt className="font-semibold">Call Us</dt>
              <dd><a href="tel:+966562513827" className="link inline-block py-1">+966 562513827</a></dd>
            </div>
          </dl>
        </div>
        <div className="bg-white p-6 sm:p-10">
          <ContactForm />
        </div>
      </div>
    </section>

    <section className="on-dark relative overflow-hidden bg-navy text-white">
      <div className="stripe-frame h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%]">
        <ResponsiveImage
          asset={assetPaths.headers.fireproofing}
          alt=""
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="stripe-cut stripe-cut-on-scroll object-[40%_30%]"
        />
      </div>
      <div className="wrap relative flex items-center py-14 lg:min-h-[30rem] lg:py-20">
        <div className="lg:max-w-[46%]">
          <h2 className="text-[clamp(1.875rem,3.6vw,3.25rem)]!">Precision-Built for the World's Harshest Environments.</h2>
          <Link to="/#contact" className="btn mt-8 bg-white text-navy hover:bg-steel">Start a Conversation</Link>
        </div>
      </div>
    </section>
  </>
);

export default HomePage;
