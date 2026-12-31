import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { partnerProfiles } from '../content/partners';
import { assetPaths } from '../lib/assets';

const PartnersPage = () => (
  <>
    <SEO
      title="Global Partners in Jubail, KSA | ADK Co., LTD."
      description="The shipbuilding, energy and maritime companies ADK Co., LTD. has worked with, and what we did for each, in Jubail, KSA and worldwide."
      path="/partners"
    />
    <PageHeader
      title="Partners"
      intro="The shipyards, power producers and energy companies we have worked with, and what we did for each of them."
      image={assetPaths.headers.shipHull}
      imagePosition="60% 40%"
    />

    <div className="wrap band">
      <ul className="border-t border-line">
        {partnerProfiles.map((partner) => (
          <li key={partner.name} className="grid gap-6 border-b border-line py-10 md:grid-cols-[11rem_1fr] md:gap-10 lg:grid-cols-[13rem_1.15fr_1fr] lg:gap-14 lg:py-12">
            <div className="flex h-28 w-44 items-center md:w-full lg:h-32">
              <img src={partner.logo} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain object-left" />
            </div>
            <div>
              <h2 className="text-2xl!">{partner.name}</h2>
              <p className="mt-2 font-medium">{partner.location}, {partner.year.replace('-Ongoing', ' to today').replace('-', ' to ')}</p>
              <p className="mt-3 max-w-prose text-muted">{partner.description}</p>
            </div>
            <div className="md:col-start-2 lg:col-start-auto">
              <h3 className="text-base!">What we did</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-blue">
                {partner.scope.map((item) => <li key={item} className="pl-1">{item}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-14 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <h2>Have a similar job?</h2>
        <Link to="/#contact" className="btn btn-primary">Request a quote</Link>
      </div>
    </div>
  </>
);

export default PartnersPage;
