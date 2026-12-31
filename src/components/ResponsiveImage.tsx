import type { ImgHTMLAttributes } from 'react';
import type { ResponsiveImageAsset } from '../lib/assets';

interface ResponsiveImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height'> {
  asset: ResponsiveImageAsset;
  alt: string;
  sizes: string;
}

const ResponsiveImage = ({ asset, alt, loading = 'lazy', ...rest }: ResponsiveImageProps) => (
  <img
    {...rest}
    src={asset.src}
    srcSet={asset.srcSet}
    width={asset.width}
    height={asset.height}
    alt={alt}
    loading={loading}
    decoding="async"
  />
);

export default ResponsiveImage;
