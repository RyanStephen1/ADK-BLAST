import { useState } from 'react';
import Lightbox from '../components/Lightbox';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';

const base = `${import.meta.env.BASE_URL}assets/certifications`;

const documents = [
  { title: 'ISO 9001:2015', type: 'Certification', img: `${base}/iso-9001-2015-v3.webp` },
  { title: 'ISO 45001:2018', type: 'Certification', img: `${base}/iso-45001-2018-v3.webp` },
  { title: 'Investment License', type: 'License', img: `${base}/investment-license-v2.webp` },
  { title: 'Company Registration', type: 'Registration', img: `${base}/company-registration-v2.webp` },
  { title: 'Company Registration (Secondary)', type: 'Registration', img: `${base}/company-registration-secondary-v2.webp` },
  { title: 'Chamber of Commerce', type: 'Certificate', img: `${base}/chamber-of-commerce-v2.webp` },
  { title: 'GOSI Certificate', type: 'Compliance', img: `${base}/gosi-certificate-v2.webp` },
  { title: 'Saudi VAT Registration', type: 'Tax Certificate', img: `${base}/saudi-vat-registration-v2.webp` },
  { title: 'Saudization Certificate', type: 'Compliance', img: `${base}/saudization-certificate-v2.webp` },
];

const groups = [
  { items: documents.slice(0, 2), first: 0, grid: 'sm:grid-cols-2', height: 'h-96 lg:h-[34rem]' },
  { items: documents.slice(2, 6), first: 2, grid: 'grid-cols-2 lg:grid-cols-4', height: 'h-40 sm:h-72 lg:h-60' },
  { items: documents.slice(6), first: 6, grid: 'grid-cols-2 sm:grid-cols-3', height: 'h-56 sm:h-80 lg:h-[26rem]' },
];

const CertificationsPage = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <SEO
        title="Certifications & Licenses in Jubail, KSA | ADK Co., LTD."
        description="Official licenses, company registrations, and international ISO certifications supporting high-standard industrial delivery and services in Jubail, KSA."
        keywords="industrial certifications Jubail, ISO certifications KSA, engineering licenses Saudi Arabia, ADK Co. LTD certifications"
        path="/certifications"
      />
      <PageHeader
        kicker="Official Credentials"
        title="Licenses & Standards."
        intro="Strict adherence to international ISO protocols and regional regulatory frameworks ensures mission-critical reliability."
      />

      <div className="wrap band space-y-12">
        {groups.map((group) => (
            <ul key={group.first} className={`grid gap-x-4 gap-y-10 sm:gap-x-6 ${group.grid}`}>
              {group.items.map((doc, index) => (
                <li key={doc.title}>
                  <button type="button" onClick={() => setSelectedIndex(group.first + index)} className="group block w-full text-left">
                    <span className={`flex items-center justify-center bg-steel p-4 sm:p-6 transition-colors group-hover:bg-line ${group.height}`}>
                      <img src={doc.img} alt="" loading="lazy" decoding="async" className="max-h-full max-w-full object-contain shadow-[0_8px_20px_-8px_rgb(22_29_56/0.35)]" />
                    </span>
                    <span className="mt-4 block text-lg font-semibold leading-snug group-hover:text-blue">{doc.title}</span>
                    <span className="block text-[0.9375rem] text-muted">{doc.type}</span>
                    <span className="link mt-2 inline-block">View</span>
                  </button>
                </li>
              ))}
            </ul>
        ))}
      </div>

      <section className="on-dark bg-navy text-white">
        <div className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24">
          <h2>Mission Critical <br />Compliance</h2>
          <div>
            <p className="max-w-2xl text-lg text-white/90">
              Operating with absolute transparency and rigorous adherence to Middle Eastern commercial requirements and global engineering safety codes.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-x-8 border-t border-white/30 sm:grid-cols-2">
              {['ISO 9001:2015', 'ISO 45001:2018', 'MISA Licensed', 'VAT Registered'].map((tag) => (
                <li key={tag} className="border-b border-white/30 py-4 font-semibold">{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Lightbox
        items={documents.map((doc) => ({ src: doc.img, title: doc.title, label: doc.type }))}
        index={selectedIndex}
        onIndexChange={setSelectedIndex}
        itemNoun="verified credentials"
      />
    </>
  );
};

export default CertificationsPage;
