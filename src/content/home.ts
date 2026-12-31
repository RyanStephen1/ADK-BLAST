import { assetPaths } from '../lib/assets';
import type { HomeCompetency, HomeValue } from '../types/content';

export const homeCompetencies: HomeCompetency[] = [
  {
    id: 'surface-preparation',
    title: 'Surface Preparation',
    desc: 'Foundational process ensuring protective coatings form a reliable bond with substrates to prevent corrosion and extend asset life.',
    img: assetPaths.services.surfacePreparation,
  },
  {
    id: 'surface-treatment',
    title: 'Surface Treatment',
    desc: 'Advanced treatments providing robust resistance against environmental oxidation while maintaining substrate mechanical integrity.',
    img: assetPaths.services.surfaceTreatment,
  },
  {
    id: 'piping',
    title: 'Piping Systems and Integrated Solutions',
    desc: 'Precision industrial piping fabrication, certified installation, and comprehensive lifecycle testing solutions.',
    img: assetPaths.services.piping,
  },
  {
    id: 'structural-steel',
    title: 'Structural Steel Engineering',
    desc: 'Large-scale structural fabrication and rectification services, delivering certified load-bearing frameworks.',
    img: assetPaths.services.structural,
  },
  {
    id: 'insulation',
    title: 'Industrial Insulation',
    desc: 'High-performance thermal, acoustic, and cryogenic insulation systems for optimal energy efficiency and worksite safety.',
    img: assetPaths.services.insulation,
  },
  {
    id: 'scaffolding',
    title: 'Scaffolding',
    desc: 'Certified industrial access solutions providing safe, load-bearing frameworks for maintenance and construction.',
    img: assetPaths.services.scaffolding,
  },
  {
    id: 'electromechanical',
    title: 'Electromechanical Installation & Commissioning',
    desc: 'Integrated mechanical and electrical services for plant equipment installation, commissioning, and optimization.',
    img: assetPaths.services.electromechanical,
  },
  {
    id: 'operational-support',
    title: 'Operational Support & Asset Management',
    desc: 'Comprehensive asset integrity and operational support services, including rope access, NDT, and industrial cleaning, ensuring long-term asset performance and safety.',
    img: assetPaths.services.operational,
  },
];

export const homePartnerLogos = [
  { src: assetPaths.partners.logos.dubaiWorld, name: 'Dubai World' },
  { src: assetPaths.partners.logos.mitsubishiPower, name: 'Mitsubishi Power' },
  { src: assetPaths.partners.logos.jgSummit, name: 'JG Summit' },
  { src: assetPaths.partners.logos.energy1590, name: '1590 Energy Corp' },
  { src: assetPaths.partners.logos.siemensEnergy, name: 'Siemens Energy' },
  { src: assetPaths.partners.logos.shell, name: 'Shell' },
  { src: assetPaths.partners.logos.qatarPetroleum, name: 'Qatar Petroleum' },
  { src: assetPaths.partners.logos.imi, name: 'International Maritime Industries (IMI)' },
  { src: assetPaths.partners.logos.hanjin, name: 'Hanjin Heavy Industries' },
  { src: assetPaths.partners.logos.agnp, name: 'AG&P' },
];

export const homeValues: HomeValue[] = [
  { title: 'Performance', desc: 'Focusing on excellence through constant advancement and fulfilling commitments' },
  { title: 'Business Practice', desc: 'Upholding the highest standards of integrity and ethical conduct in all operations' },
  { title: 'Safety & HSE', desc: 'Upholding a culture of safety and environmental obligations across every worksite' },
  { title: 'Development', desc: 'Promoting growth through continuous learning and engineering improvement' },
  { title: 'Customer Care', desc: 'Providing exceptional service with a strong dedication to client relationships' },
];
