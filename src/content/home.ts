import { assetPaths } from '../lib/assets';

export const companyFacts = [
  { value: '1985', label: 'Founded in Busan, Korea' },
  { value: '350+', label: 'Projects completed' },
  { value: '13+', label: 'Countries worked in' },
  { value: '50,000 m²', label: 'Fabrication capacity' },
  { value: '100%', label: 'Safety record' },
];

const { logos } = assetPaths.partners;

export const homePartnerLogos = [
  { src: logos.imi, name: 'International Maritime Industries (IMI)' },
  { src: logos.siemensEnergy, name: 'Siemens Energy' },
  { src: logos.energy1590, name: '1590 Energy Corp' },
  { src: logos.shell, name: 'Shell' },
  { src: logos.mitsubishiPower, name: 'Mitsubishi Power' },
  { src: logos.qatarPetroleum, name: 'Qatar Petroleum' },
  { src: logos.dubaiWorld, name: 'Dubai World' },
  { src: logos.hanjin, name: 'Hanjin Heavy Industries' },
  { src: logos.agnp, name: 'AG&P' },
  { src: logos.jgSummit, name: 'JG Summit' },
];

export const homeValues = [
  { title: 'Performance', desc: 'We keep improving how we work, and we deliver what we commit to.' },
  { title: 'Business practice', desc: 'We hold every operation to high standards of integrity and ethical conduct.' },
  { title: 'Safety and environment', desc: 'We meet our safety and environmental obligations on every worksite.' },
  { title: 'Development', desc: 'Our people grow through continuous learning and better engineering.' },
  { title: 'Customer care', desc: 'We look after our clients and build relationships that last.' },
];
