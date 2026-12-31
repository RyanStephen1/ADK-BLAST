const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export interface ResponsiveImageAsset {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

const responsiveAsset = (
  path: string,
  width: number,
  height: number,
  variants: number[],
): ResponsiveImageAsset => {
  const extensionIndex = path.lastIndexOf('.');
  const basePath = extensionIndex >= 0 ? path.slice(0, extensionIndex) : path;
  const extension = extensionIndex >= 0 ? path.slice(extensionIndex) : '';

  return {
    src: asset(path),
    srcSet: [
      ...variants.map((variant) => `${asset(`${basePath}-${variant}${extension}`)} ${variant}w`),
      `${asset(path)} ${width}w`,
    ].join(', '),
    width,
    height,
  };
};

const serviceImage = (name: string) => responsiveAsset(`services/${name}.webp`, 1200, 675, [480, 768]);

export const assetPaths = {
  brand: {
    logoMark: asset('brand/logo-mark.svg'),
  },
  headers: {
    fireproofing: responsiveAsset('home/hero/hero-6.webp', 1346, 757, [480, 768]),
    shipHull: responsiveAsset('home/hero/hero-2.webp', 1346, 757, [480, 768]),
    pipeRun: responsiveAsset('home/hero/hero-4.webp', 1346, 757, [480, 768]),
    steelTower: responsiveAsset('home/hero/hero-5.webp', 1920, 1080, [480, 768]),
  },
  services: {
    surfacePreparation: serviceImage('surface-preparation'),
    surfaceTreatment: serviceImage('surface-treatment'),
    piping: serviceImage('piping'),
    structural: serviceImage('structural'),
    insulation: serviceImage('insulation'),
    scaffolding: serviceImage('scaffolding'),
    electromechanical: serviceImage('electromechanical'),
    operational: serviceImage('operational'),
  },
  partners: {
    logos: {
      energy1590: asset('partners/logos/1590-energy.svg'),
      agnp: asset('partners/logos/agnp.svg'),
      dubaiWorld: asset('partners/logos/dubai-world.svg'),
      hanjin: asset('partners/logos/hanjin.svg'),
      imi: asset('partners/logos/imi.svg'),
      jgSummit: asset('partners/logos/jg-summit.svg'),
      mitsubishiPower: asset('partners/logos/mitsubishi-power.svg'),
      qatarPetroleum: asset('partners/logos/qatar-petroleum.svg'),
      shell: asset('partners/logos/shell.svg'),
      siemensEnergy: asset('partners/logos/siemens-energy.svg'),
    },
  },
} as const;


