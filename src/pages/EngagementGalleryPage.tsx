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

  const images = selectedScope
    ? engagement.images.filter((image) => image.scopeId === selectedScope)
    : engagement.images;

  return (
    <>
      <SEO
        title={`${engagement.shortName} Project Gallery | ADK Co., LTD. Jubail, KSA`}
        description={`Project gallery for ${engagement.name}. Industrial engineering services and projects in Jubail, KSA.`}
        path={engagement.galleryPath}
      />
      <header className="on-dark bg-navy text-white">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1fr_22rem] lg:py-20">
          <div>
            <Link to="/history#active-engagements" className="inline-block py-2 underline underline-offset-4 hover:decoration-2">Back to history</Link>
            <h1 className="mt-4">{engagement.name}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">{engagement.summary}</p>
            <p className="mt-3 text-white/90">Our work: {engagement.scopes.map((scope) => scope.label.toLowerCase()).join(', ')}</p>
          </div>
          <div className="flex h-52 items-center justify-center bg-white p-6">
            <img src={engagement.logo} alt="" decoding="async" className="h-full w-full object-contain" />
          </div>
        </div>
      </header>

      <div className="wrap band">
        {engagement.images.length === 0 ? (
          <div className="max-w-2xl">
            <h2>Photos are on the way</h2>
            <p className="mt-4 text-lg text-muted">
              We are preparing images from our work with {engagement.shortName}. If you need project references now, ask our team.
            </p>
            <Link to="/#contact" className="btn btn-primary mt-8">Ask for references</Link>
          </div>
        ) : (
          <>
            <h2>Project photos</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {[{ id: '', label: 'All' }, ...engagement.scopes].map((scope) => (
                <button
                  key={scope.id}
                  type="button"
                  aria-pressed={selectedScope === scope.id}
                  onClick={() => setSelectedScope(scope.id)}
                  className="min-h-11 border-2 border-navy px-4 font-semibold text-navy aria-pressed:bg-navy aria-pressed:text-white"
                >
                  {scope.label}
                </button>
              ))}
            </div>
            {images.length === 0 && <p className="mt-8 text-muted">There are no photos of this work yet.</p>}
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {images.map((image, index) => (
                <li key={image.filePath}>
                  <button type="button" onClick={() => setSelectedIndex(index)} className="block w-full">
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <Lightbox
        items={images.map((image) => ({ src: image.src, title: image.alt, label: `${engagement.shortName} gallery` }))}
        index={selectedIndex}
        onIndexChange={setSelectedIndex}
        itemNoun="photos"
      />
    </>
  );
};

export default EngagementGalleryPage;
