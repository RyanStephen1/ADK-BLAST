import { useState } from 'react';
import Lightbox from '../components/Lightbox';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';

const base = `${import.meta.env.BASE_URL}assets/certifications`;

const documents = [
  { title: 'ISO 9001:2015', type: 'Quality management', img: `${base}/iso-9001-2015-v2.webp` },
  { title: 'ISO 45001:2018', type: 'Occupational health and safety', img: `${base}/iso-45001-2018-v2.webp` },
  { title: 'Investment license', type: 'License', img: `${base}/investment-license-v2.webp` },
  { title: 'Company registration', type: 'Registration', img: `${base}/company-registration-v2.webp` },
  { title: 'Company registration (secondary)', type: 'Registration', img: `${base}/company-registration-secondary-v2.webp` },
  { title: 'Chamber of Commerce', type: 'Certificate', img: `${base}/chamber-of-commerce-v2.webp` },
  { title: 'GOSI certificate', type: 'Compliance', img: `${base}/gosi-certificate-v2.webp` },
  { title: 'Saudi VAT registration', type: 'Tax certificate', img: `${base}/saudi-vat-registration-v2.webp` },
  { title: 'Saudization certificate', type: 'Compliance', img: `${base}/saudization-certificate-v2.webp` },
];

const groups = [
  { heading: 'Management systems', items: documents.slice(0, 2), first: 0, grid: 'sm:grid-cols-2', height: 'h-96 lg:h-[34rem]' },
  { heading: 'Licenses and registrations', items: documents.slice(2), first: 2, grid: 'grid-cols-2 lg:grid-cols-4', height: 'h-48 sm:h-72' },
];

const CertificationsPage = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <SEO
        title="Certifications & Licenses in Jubail, KSA | ADK Co., LTD."
        description="Official licenses, company registrations, and international ISO certifications supporting high-standard industrial delivery and services in Jubail, KSA."
        path="/certifications"
      />
      <PageHeader title="Certifications and licenses" intro="Copies of our ISO certificates, Saudi licenses and company registrations. Select any document to read it in full." />

      <div className="wrap band space-y-20">
        {groups.map((group) => (
          <section key={group.heading}>
            <h2>{group.heading}</h2>
            <ul className={`mt-8 grid gap-x-4 gap-y-10 sm:gap-x-6 ${group.grid}`}>
              {group.items.map((doc, index) => (
                <li key={doc.title}>
                  <button type="button" onClick={() => setSelectedIndex(group.first + index)} className="group block w-full text-left">
                    <span className={`flex items-center justify-center bg-steel p-4 sm:p-6 transition-colors group-hover:bg-line ${group.height}`}>
                      <img src={doc.img} alt="" loading="lazy" decoding="async" className="max-h-full max-w-full object-contain shadow-[0_8px_20px_-8px_rgb(22_29_56/0.35)]" />
                    </span>
                    <span className="mt-4 block text-lg font-semibold leading-snug group-hover:text-blue">{doc.title}</span>
                    <span className="block text-[0.9375rem] text-muted">{doc.type}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Lightbox
        items={documents.map((doc) => ({ src: doc.img, title: doc.title, label: doc.type }))}
        index={selectedIndex}
        onIndexChange={setSelectedIndex}
        itemNoun="documents"
      />
    </>
  );
};

export default CertificationsPage;
