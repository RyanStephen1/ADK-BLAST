import { Link } from 'react-router-dom';
import type { LegalSection } from '../types/content';
import PageHeader from './PageHeader';

interface LegalPageProps {
  title: string;
  intro: string;
  documentLabel: string;
  documentTitle: string;
  summary: string;
  updated: string;
  contentsLabel: string;
  idPrefix: string;
  sections: LegalSection[];
}

const LegalPage = ({ title, intro, documentLabel, documentTitle, summary, updated, contentsLabel, idPrefix, sections }: LegalPageProps) => (
  <>
    <PageHeader kicker="Legal" title={title} intro={intro} />
    <div className="wrap band lg:grid lg:grid-cols-[18rem_1fr] lg:gap-20">
      <nav aria-labelledby="legal-contents" className="mb-12 border-b border-line pb-8 lg:mb-0 lg:border-0 lg:pb-0">
        <div className="lg:sticky lg:top-28">
          <p id="legal-contents" className="mb-3 font-semibold">{contentsLabel}</p>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <Link to={`#${idPrefix}-${section.id}`} className="flex gap-2 py-1.5 text-[0.9375rem] leading-snug text-muted hover:text-blue hover:underline hover:underline-offset-4">
                  <span className="font-semibold tabular-nums">{section.id}.</span>
                  {section.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="max-w-[44rem]">
        <p className="kicker">{documentLabel}</p>
        <h2>{documentTitle}</h2>
        <p className="mt-6 text-lg">{summary}</p>
        <p className="mb-14 mt-4 text-muted">Last updated: {updated}</p>
        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.id} id={`${idPrefix}-${section.id}`}>
              <p className="font-semibold text-blue">Section {section.id}</p>
              <h3 className="mt-1 text-2xl!">{section.title}</h3>
              <div className="mt-4 space-y-4">
                {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  </>
);

export default LegalPage;
