import { Link } from 'react-router-dom';
import type { LegalSection } from '../types/content';
import PageHeader from './PageHeader';

interface LegalPageProps {
  title: string;
  intro: string;
  updated: string;
  idPrefix: string;
  sections: LegalSection[];
}

const LegalPage = ({ title, intro, updated, idPrefix, sections }: LegalPageProps) => (
  <>
    <PageHeader title={title} intro={intro} />
    <div className="wrap band lg:grid lg:grid-cols-[17rem_1fr] lg:gap-20">
      <nav aria-label={`${title} contents`} className="mb-12 border-b border-line pb-8 lg:mb-0 lg:border-0 lg:pb-0">
        <ol className="lg:sticky lg:top-28">
          {sections.map((section) => (
            <li key={section.id}>
              <Link to={`#${idPrefix}-${section.id}`} className="block py-1.5 text-[0.9375rem] leading-snug text-muted hover:text-blue hover:underline hover:underline-offset-4">{section.title}</Link>
            </li>
          ))}
        </ol>
      </nav>
      <div className="max-w-[44rem]">
        <p className="mb-10 text-muted">Last updated: {updated}</p>
        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.id} id={`${idPrefix}-${section.id}`}>
              <h2 className="text-2xl!">{section.title}</h2>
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
