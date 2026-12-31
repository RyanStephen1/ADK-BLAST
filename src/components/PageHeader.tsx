import type { ReactNode } from 'react';
import type { ResponsiveImageAsset } from '../lib/assets';
import ResponsiveImage from './ResponsiveImage';

interface PageHeaderProps {
  kicker: string;
  title: ReactNode;
  intro: string;
  image?: ResponsiveImageAsset;
  imagePosition?: string;
  children?: ReactNode;
}

const PageHeader = ({ kicker, title, intro, image, imagePosition = 'center', children }: PageHeaderProps) => (
  <header className="on-dark relative overflow-hidden bg-navy text-white">
    {image && (
      <div className="stripe-frame h-52 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%]">
        <ResponsiveImage
          asset={image}
          alt=""
          sizes="(min-width: 1024px) 52vw, 100vw"
          loading="eager"
          fetchPriority="high"
          className="stripe-cut"
          style={{ objectPosition: imagePosition }}
        />
      </div>
    )}
    <div className={`wrap relative py-12 lg:py-24 ${image ? 'lg:min-h-[27rem]' : ''}`}>
      <div className={image ? 'lg:max-w-[44%]' : 'max-w-3xl'}>
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="mt-6 max-w-[36rem] text-lg text-white/90">{intro}</p>
        {children}
      </div>
    </div>
  </header>
);

export default PageHeader;
