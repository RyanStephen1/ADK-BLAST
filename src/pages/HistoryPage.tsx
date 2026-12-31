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
      description="From Busan in 1985 to Jubail today: how ADK Co., LTD. grew through work for shipyards, power producers and energy companies."
      path="/history"
    />
    <PageHeader
      title="Our history since 1985"
      intro="ADK started in Korea in 1985, serving shipyards. Work in Dubai, Qatar, the Philippines and Saudi Arabia followed."
      image={assetPaths.headers.steelTower}
      imagePosition="65% 50%"
    />

    <section className="band">
      <div className="wrap">
        <h2>Milestones</h2>
        <ol className="mt-10 border-t border-line">
          {milestoneYears.map((year) => (
            <li key={year} className="grid gap-3 border-b border-line py-8 sm:grid-cols-[9rem_1fr] sm:gap-10 lg:grid-cols-[20rem_1fr]">
              <p className="text-4xl font-semibold leading-none tracking-tight text-navy [font-stretch:112%] lg:text-6xl">{year}</p>
              <div className="space-y-6">
                {historyMilestones.filter((milestone) => milestone.year === year).map((milestone) => (
                  <div key={milestone.title}>
                    <h3>{milestone.title}</h3>
                    <p className="mt-2 max-w-prose text-muted">{milestone.desc}</p>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="active-engagements" className="bg-steel">
      <div className="wrap band">
        <h2>Current projects</h2>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {historyEngagements.map((engagement) => (
            <li key={engagement.id} className="flex flex-col bg-white p-7 lg:p-9">
              <img src={engagement.logo} alt="" loading="lazy" decoding="async" className="h-24 w-44 object-contain object-left" />
              <h3 className="mt-6">{engagement.name}</h3>
              <p className="mt-2 text-muted">{engagement.summary}</p>
              <p className="mb-6 mt-3">{engagement.scopes.map((scope) => scope.label).join(', ')}</p>
              <Link to={engagement.galleryPath} className="link mt-auto w-fit py-1">
                Project gallery<span className="sr-only"> for {engagement.shortName}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default HistoryPage;
