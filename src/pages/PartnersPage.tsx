import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { partnerProfiles } from '../content/partners';
import { assetPaths } from '../lib/assets';

const labelClass = 'text-base! text-blue';

const PartnersPage = () => (
  <>
    <SEO
      title="Global Partners in Jubail, KSA | ADK Co., LTD."
      description="Explore ADK Co., LTD.'s strategic alliances with global industry leaders across shipbuilding, energy, and maritime sectors in Jubail, KSA and worldwide."
      keywords="industrial partners Jubail, global engineering alliances KSA, ADK strategic partners Saudi Arabia"
      path="/partners"
    />
    <PageHeader
      kicker="Strategic Alliances"
      title={<>Our Global <br />Network Architecture</>}
      intro="Forging long-term high-precision partnerships with industry leaders to deliver integrated engineering solutions worldwide."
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
              <p className="text-muted">{partner.category}</p>
              <h2 className="mt-1 text-2xl!">{partner.name}</h2>
              <h3 className={`${labelClass} mt-5`}>Executive Summary</h3>
              <p className="mt-1 max-w-prose">{partner.description}</p>
            </div>
            <div className="space-y-5 md:col-start-2 lg:col-start-auto">
              <dl className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="font-[650] leading-snug text-blue">Strategic Location</dt>
                  <dd className="mt-1">{partner.location}</dd>
                </div>
                <div>
                  <dt className="font-[650] leading-snug text-blue">Partnership Tenure</dt>
                  <dd className="mt-1">{partner.year}</dd>
                </div>
              </dl>
              <div>
                <h3 className={labelClass}>Verified Technical Scope</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-blue">
                  {partner.scope.map((item) => <li key={item} className="pl-1">{item}</li>)}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </>
);

export default PartnersPage;
