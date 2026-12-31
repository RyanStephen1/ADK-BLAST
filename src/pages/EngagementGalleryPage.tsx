import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import SEO from '../components/SEO';
import { historyGalleryEntries } from '../content/historyGalleries';
import NotFoundPage from './NotFoundPage';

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
  const images = selectedScope
    ? engagement.images.filter((image) => image.scopeId === selectedScope)
    : engagement.images;

  return (
    <>
      <SEO
        title={`${engagement.shortName} Project Gallery | ADK Co., LTD. Jubail, KSA`}
        description={`Project gallery for ${engagement.name}. Industrial engineering services and projects in Jubail, KSA.`}
        keywords="industrial projects Jubail, engineering gallery KSA, ADK projects Saudi Arabia"
        path={engagement.galleryPath}
      />
      <header className="on-dark bg-navy text-white">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1fr_22rem] lg:py-20">
          <div>
            <Link to="/history#active-engagements" className="mb-6 inline-block py-2 underline underline-offset-4 hover:decoration-2">Back to history</Link>
            <p className="kicker">Active Global Engagement</p>
            <h1 className="text-[clamp(2rem,4vw,3.5rem)]!">{engagement.name}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">{engagement.galleryIntro}</p>
          </div>
          <div className="flex h-52 items-center justify-center bg-white p-6">
            <img src={engagement.logo} alt={engagement.shortName} decoding="async" className="h-full w-full object-contain" />
          </div>
        </div>
        <div className="border-t border-white/20">
          <div className="wrap flex flex-col gap-x-10 gap-y-3 py-6 sm:flex-row sm:flex-wrap sm:items-center">
            <p id="scope-label" className="text-white/90">Scope of Work</p>
            <ul aria-labelledby="scope-label" className="flex flex-wrap gap-x-8 gap-y-3 font-semibold">
              {engagement.scopes.map((scope) => (
                <li key={scope.id}>
                  {hasImages ? (
                    <button
                      type="button"
                      aria-pressed={selectedScope === scope.id}
                      onClick={() => {
                        setSelectedScope(selectedScope === scope.id ? '' : scope.id);
                        setSelectedIndex(null);
                      }}
                      className="min-h-11 border-2 border-white px-4 aria-pressed:bg-white aria-pressed:text-navy"
                    >
                      {scope.label}
                    </button>
                  ) : scope.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <div className="wrap band">
        <p className="kicker">Gallery</p>
        <h2>
          {!hasImages
            ? 'Project photography coming soon.'
            : activeScope
              ? `${activeScope.label} image archive.`
              : 'Project image archive.'}
        </h2>
        {hasImages && engagement.scopes.length > 0 && (
          <p className="mt-4 text-muted">
            {activeScope
              ? 'Showing images for the selected work scope only.'
              : 'Select a work scope above to filter the images.'}
          </p>
        )}

        {images.length > 0 ? (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {images.map((image, index) => (
              <li key={image.filePath}>
                <button type="button" onClick={() => setSelectedIndex(index)} className="block w-full">
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 max-w-2xl text-lg text-muted">
            {hasImages
              ? 'There are no images for this scope yet.'
              : `We are preparing images from our work with ${engagement.shortName}. For project references in the meantime, please contact our team.`}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {images.length === 0 && <Link to="/#contact" className="btn btn-primary">Request Project References</Link>}
          <Link to="/history#active-engagements" className="btn btn-outline">Return to active engagements</Link>
        </div>
      </div>

      <Lightbox
        items={images.map((image) => ({ src: image.src, title: image.alt, label: `${engagement.shortName} Gallery` }))}
        index={selectedIndex}
        onIndexChange={setSelectedIndex}
        itemNoun="gallery images"
      />
    </>
  );
};

export default EngagementGalleryPage;
