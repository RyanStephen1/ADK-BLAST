import React from 'react';
import { Head } from 'vite-react-ssg';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string;
  structuredData?: Record<string, unknown>;
  canonicalUrl?: string;
  noIndex?: boolean;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  path,
  image,
  keywords,
  structuredData,
  canonicalUrl,
  noIndex = false,
}) => {
  const url = canonicalUrl || `https://www.adknprotech.com${path}`;
  const defaultImage = "https://www.adknprotech.com/assets/og-image.jpg";

  return (
    <Head>
      {/* Basic meta tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {!noIndex && <link rel="canonical" href={url} />}
      <meta name="robots" content={noIndex ? 'noindex' : 'index, follow'} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content="ADK Co., LTD" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Head>
  );
};

export default SEO;
