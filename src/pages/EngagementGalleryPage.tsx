import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Maximize2 } from 'lucide-react';
import Lightbox from '../components/Lightbox';
import SEO from '../components/SEO';
import NotFoundPage from './NotFoundPage';
import { historyGalleryEntries } from '../content/historyGalleries';

const EngagementGalleryPage = () => {
  const { engagementId } = useParams<{ engagementId: string }>();
  const engagement = historyGalleryEntries.find((item) => item.id === engagementId);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedScope, setSelectedScope] = useState('');

  if (!engagement) {
    return <NotFoundPage />;
  }

  const hasImages = engagement.images.length > 0;
  const activeScope = engagement.scopes.find((scope) => scope.id === selectedScope);
  const filteredImages = selectedScope
    ? engagement.images.filter((image) => image.scopeId === selectedScope)
    : engagement.images;

  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased">
      <SEO
        title={`${engagement.shortName} Project Gallery | ADK Co., LTD. Jubail, KSA`}
        description={`Project gallery for ${engagement.name}. Industrial engineering services and projects in Jubail, KSA.`}
        keywords="industrial projects Jubail, engineering gallery KSA, ADK projects Saudi Arabia"
        path={engagement.galleryPath}
      />

      <div>
        <section className="relative overflow-hidden bg-on-background pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-40">
          <div className="absolute right-0 top-0 h-full w-1/2 opacity-10 pointer-events-none">
            <div className="industrial-gradient h-full w-full" />
          </div>

          <div className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-6 md:px-8 xl:px-10">
            <Link
              to="/history#active-engagements"
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-accent transition-colors hover:text-white sm:mb-10"
            >
              <ArrowLeft size={16} />
              <span>Back to history</span>
            </Link>

            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <span className="mb-6 block text-[11px] font-black uppercase tracking-[0.34em] text-accent">
                  Active Global Engagement
                </span>
                <h1 className="max-w-4xl text-4xl font-extrabold uppercase italic leading-[0.9] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                  {engagement.name}
                </h1>
                <p className="mt-8 max-w-2xl border-l border-primary/40 pl-5 text-base font-light leading-relaxed text-white/85 sm:pl-6 sm:text-lg">
                  {engagement.galleryIntro}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="flex min-h-[180px] items-center justify-center rounded-[1.75rem] border border-white/70 bg-white p-8 shadow-[0_24px_80px_rgba(10,17,40,0.18)] sm:min-h-[220px] sm:p-10">
                  <img
                    src={engagement.logo}
                    alt={engagement.shortName}
                    className="max-h-24 w-auto max-w-full object-contain sm:max-h-28 md:max-h-32"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            {engagement.scopes.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10">
                <div className="mb-4 text-[10px] font-black uppercase tracking-[0.32em] text-accent/80">
                  Scope of Work
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {engagement.scopes.map((scope, index) => {
                    const isActive = selectedScope === scope.id;
                    const itemNumber = String(index + 1).padStart(2, '0');

                    return (
                      <button
                        key={scope.id}
                        type="button"
                        disabled={!hasImages}
                        aria-pressed={hasImages ? isActive : undefined}
                        onClick={() => {
                          setSelectedScope(isActive ? '' : scope.id);
                          setSelectedIndex(null);
                        }}
                        className={`rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                          isActive
                            ? 'border-accent bg-white text-on-background shadow-[0_20px_60px_rgba(0,0,0,0.18)]'
                            : 'border-white/12 bg-white/6 text-white enabled:hover:border-white/24 enabled:hover:bg-white/10'
                        }`}
                      >
                        <div className="mb-3 flex items-center justify-between gap-4">
                          <span className={`text-[10px] font-black uppercase tracking-[0.28em] ${isActive ? 'text-primary' : 'text-accent'}`}>
                            {itemNumber}
                          </span>
                          <span className={`h-2.5 w-2.5 rounded-full ${isActive ? 'bg-primary' : 'bg-white/30'}`} />
                        </div>
                        <div className={`text-base font-semibold leading-snug sm:text-lg ${isActive ? 'text-on-background' : 'text-white'}`}>
                          {scope.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#dbe7ff] py-16 sm:py-20 md:py-24 xl:py-32">
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(177,197,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(177,197,255,0.16) 1px, transparent 1px)',
              backgroundSize: '96px 96px'
            }}
          />

          <div className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-6 md:px-8 xl:px-10">
            <div className="mb-10 space-y-6 sm:mb-12 sm:space-y-8">
              <div>
                <span className="mb-4 block text-[11px] font-black uppercase tracking-[0.3em] text-primary">
                  Gallery
                </span>
                <h2 className="text-3xl font-extrabold uppercase italic tracking-tight text-on-background sm:text-4xl lg:text-5xl">
                  {!hasImages
                    ? 'Project photography coming soon.'
                    : activeScope
                      ? `${activeScope.label} image archive.`
                      : 'Project image archive.'}
                </h2>
                {hasImages && engagement.scopes.length > 0 && (
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-on-surface-variant sm:text-base">
                    {activeScope
                      ? 'Showing images for the selected work scope only.'
                      : 'Select a work scope above to filter the images.'}
                  </p>
                )}
              </div>
            </div>

            {filteredImages.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredImages.map((image, index) => (
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    key={image.filePath}
                    className="group overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/80 text-left shadow-ambient transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-surface-container-lowest">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-outline-variant/10 px-5 py-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-on-surface-variant">
                        Image {index + 1}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-primary">
                        <Maximize2 size={15} />
                        View
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-[1.75rem] border border-white/60 bg-white/80 px-6 py-16 text-center shadow-ambient sm:px-10">
                <p className="mx-auto mb-8 max-w-2xl text-base leading-7 text-on-surface-variant">
                  {hasImages
                    ? 'There are no images for this scope yet.'
                    : `We are preparing images from our work with ${engagement.shortName}. For project references in the meantime, please contact our team.`}
                </p>
                <Link
                  to="/#contact"
                  className="label-sm inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-8 py-4 text-white transition-colors hover:bg-primary-container"
                >
                  Request Project References
                </Link>
              </div>
            )}

            <div className="mt-8 flex justify-end sm:mt-10">
              <Link
                to="/history#active-engagements"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary shadow-ambient transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Return to active engagements</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Lightbox
        items={filteredImages.map((image) => ({
          src: image.src,
          title: image.alt,
          label: `${engagement.shortName} Gallery`,
        }))}
        index={selectedIndex}
        onIndexChange={setSelectedIndex}
        itemNoun="gallery images"
      />
    </div>
  );
};

export default EngagementGalleryPage;
