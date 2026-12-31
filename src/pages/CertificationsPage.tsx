import { useState } from 'react';
import { motion as m } from 'framer-motion';
import { Shield, Maximize2 } from 'lucide-react';
import Lightbox from '../components/Lightbox';
import SEO from '../components/SEO';

const certificateAssetBase = `${import.meta.env.BASE_URL}assets/certifications`;
const documents = [
  { id: 1, title: "ISO 9001:2015", type: "Certification", img: `${certificateAssetBase}/iso-9001-2015-v2.webp` },
  { id: 2, title: "ISO 45001:2018", type: "Certification", img: `${certificateAssetBase}/iso-45001-2018-v2.webp` },
  { id: 3, title: "Investment License", type: "License", img: `${certificateAssetBase}/investment-license-v2.webp` },
  { id: 4, title: "Company Registration", type: "Registration", img: `${certificateAssetBase}/company-registration-v2.webp` },
  { id: 5, title: "Company Registration (Secondary)", type: "Registration", img: `${certificateAssetBase}/company-registration-secondary-v2.webp` },
  { id: 6, title: "Chamber of Commerce", type: "Certificate", img: `${certificateAssetBase}/chamber-of-commerce-v2.webp` },
  { id: 7, title: "GOSI Certificate", type: "Compliance", img: `${certificateAssetBase}/gosi-certificate-v2.webp` },
  { id: 8, title: "Saudi VAT Registration", type: "Tax Certificate", img: `${certificateAssetBase}/saudi-vat-registration-v2.webp` },
  { id: 9, title: "Saudization Certificate", type: "Compliance", img: `${certificateAssetBase}/saudization-certificate-v2.webp` },
];

const CertificationsPage = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <div className="bg-surface text-on-surface antialiased">
      <SEO
        title="Certifications & Licenses in Jubail, KSA | ADK Co., LTD."
        description="Official licenses, company registrations, and international ISO certifications supporting high-standard industrial delivery and services in Jubail, KSA."
        keywords="industrial certifications Jubail, ISO certifications KSA, engineering licenses Saudi Arabia, ADK Co. LTD certifications"
        path="/certifications"
      />

      <div>
        {/* Header Section */}
        <section className="relative overflow-hidden bg-on-background pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-40">
          <div className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-6 md:px-8 xl:px-10">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
              <span className="mb-6 block text-[10px] font-bold uppercase tracking-[0.5em] text-accent sm:mb-8">Official Credentials</span>
              <h1 className="mb-8 text-4xl font-extrabold uppercase italic leading-[0.9] tracking-tight sm:text-5xl md:mb-10 md:text-7xl xl:text-8xl">
                Licenses & <br /><span className="text-white/60">Standards.</span>
              </h1>
              <p className="max-w-2xl border-l border-white/20 pl-4 text-base font-light leading-relaxed text-white/90 sm:pl-6 sm:text-lg md:pl-8 lg:text-xl">
                Strict adherence to international ISO protocols and regional regulatory frameworks ensures mission-critical reliability.
              </p>
            </m.div>
          </div>
          <div className="absolute top-0 right-0 h-full w-1/3 opacity-5 pointer-events-none">
            <div className="industrial-gradient w-full h-full rotate-180"></div>
          </div>
        </section>

        {/* Documentation Grid */}
        <section className="bg-white py-20 sm:py-24 md:py-32 xl:py-40">
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 md:px-8 xl:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/5 border border-black/5">
              {documents.map((doc, idx) => (
                <div
                  key={doc.id}
                  className="flex min-h-[360px] flex-col justify-between border-b border-r border-black/5 bg-white p-5 sm:min-h-[420px] sm:p-6 md:p-8 lg:min-h-[500px] lg:p-10"
                >
                  <div className="group flex flex-1 items-center justify-center overflow-hidden bg-surface-container-lowest p-4 sm:p-6 md:p-8">
                    <img
                      src={doc.img}
                      alt={doc.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="mt-6 sm:mt-8 md:mt-10">
                    <span className="text-primary font-bold uppercase text-[9px] tracking-[0.3em] block mb-4">{doc.type}</span>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <h3 className="text-xl font-extrabold uppercase italic leading-none tracking-tighter text-on-background sm:text-2xl">{doc.title}</h3>
                      <button type="button" aria-label={`View ${doc.title}`} onClick={() => setSelectedIndex(idx)} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">
                        <Maximize2 className="w-5 h-5" /> View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compliance Banner */}
        <section className="relative overflow-hidden bg-on-background py-20 sm:py-24 md:py-32">
          <div className="relative z-10 mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-10 px-4 sm:px-6 md:flex-row md:gap-12 md:px-8 xl:gap-16 xl:px-10">
            <div className="max-w-2xl text-center md:text-left">
              <h3 className="mb-6 text-3xl font-extrabold uppercase italic tracking-tighter text-white sm:text-4xl md:mb-8">Mission Critical <br /><span className="text-accent">Compliance</span></h3>
              <p className="mb-8 border-l-2 border-primary/20 pl-5 text-base font-light leading-relaxed text-white/80 sm:mb-10 sm:pl-6 sm:text-lg md:mb-12 md:pl-8">
                Operating with absolute transparency and rigorous adherence to Middle Eastern commercial requirements and global engineering safety codes.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                {["ISO 9001:2015", "ISO 45001:2018", "MISA Licensed", "VAT Registered"].map((tag, i) => (
                  <span key={i} className="text-[9px] font-bold uppercase tracking-[0.3em] px-6 py-3 border border-white/10 text-white/80">{tag}</span>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <Shield size={140} className="text-accent/30 sm:h-[160px] sm:w-[160px] md:h-[180px] md:w-[180px]" strokeWidth={1} />
            </div>
          </div>
        </section>
      </div>

      <Lightbox
        items={documents.map((doc) => ({ src: doc.img, title: doc.title, label: doc.type }))}
        index={selectedIndex}
        onIndexChange={setSelectedIndex}
        itemNoun="verified credentials"
      />
    </div>
  );
};

export default CertificationsPage;
