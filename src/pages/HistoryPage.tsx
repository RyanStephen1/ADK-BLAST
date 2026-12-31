import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { historyEngagements, historyMilestones } from '../content/history';
import { assetPaths } from '../lib/assets';

const milestoneYears = [...new Set(historyMilestones.map((milestone) => milestone.year))];

const HistoryPage = () => (
  <>
    <SEO
      title="History & Legacy | ADK Co., LTD."
      description="Over 40 years of precision engineering excellence and trusted global partnerships."
      path="/history"
    />
    <PageHeader
      kicker="Precision Since 1985"
      title={<>Our Legacy of <br />Precision Engineering</>}
      intro="Over 40 years of industrial engineering excellence, delivering technical sophistication and unyielding reliability to the world's most demanding sectors."
      image={assetPaths.headers.steelTower}
      imagePosition="65% 50%"
    />

    <section className="band">
      <div className="wrap">
        <p className="kicker">Chronological Growth</p>
        <h2>Strategic Milestones.</h2>
        <ol className="mt-10 border-t border-line">
          {milestoneYears.map((year) => (
            <li key={year} className="grid gap-3 border-b border-line py-8 sm:grid-cols-[9rem_1fr] sm:gap-10 lg:grid-cols-[20rem_1fr]">
              <p className="text-4xl font-semibold leading-none tracking-tight text-navy [font-stretch:112%] lg:text-6xl">{year}</p>
              <div className="space-y-8">
                {historyMilestones.filter((milestone) => milestone.year === year).map((milestone) => (
                  <div key={milestone.title}>
                    <p className="font-semibold leading-snug text-blue">{milestone.label}</p>
                    <h3 className="mt-1">{milestone.title}</h3>
                    <p className="mt-2 max-w-prose text-muted">{milestone.desc}</p>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="active-engagements" className="scroll-mt-20! bg-steel">
      <div className="wrap band">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <p className="kicker">Currently Working With:</p>
            <h2>Active Global <br />Engagements.</h2>
          </div>
          <p className="text-lg text-muted">
            We are actively executing engineering and technical projects in collaboration with tier-1 global partners, delivering high standards in marine infrastructure, energy systems, and industrial operations.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {historyEngagements.map((engagement) => (
            <li key={engagement.id} className="flex flex-col bg-white p-7 lg:p-9">
              <img src={engagement.logo} alt="" loading="lazy" decoding="async" className="h-24 w-44 object-contain object-left" />
              <h3 className="mt-6">{engagement.name}</h3>
              <dl className="mb-6 mt-4 space-y-4">
                <div>
                  <dt className="font-semibold text-blue">Summary</dt>
                  <dd className="mt-1 text-muted">{engagement.summary}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-blue">Sector</dt>
                  <dd className="mt-1 text-muted">{engagement.sector}</dd>
                </div>
              </dl>
              <Link to={engagement.galleryPath} className="link mt-auto w-fit py-1">
                View project gallery<span className="sr-only">: {engagement.shortName}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="bg-navy text-white">
      <div className="wrap py-16 lg:py-24">
        <h2 className="text-[clamp(1.875rem,3.6vw,3.25rem)]!">A Legacy Built Across Continents</h2>
        <p className="mt-4 text-lg text-white/90">4 Strategic Hubs • 40 Years • Infinite Precision</p>
      </div>
    </section>
  </>
);

export default HistoryPage;
