import { assetPaths } from '../lib/assets';
import type { HistoryEngagement, HistoryMilestone } from '../types/content';

export const historyMilestones: HistoryMilestone[] = [
  { year: '1985', title: 'Established in Korea', desc: 'Registered vendor to Keppel, Sembawang, Jurong shipyards.' },
  { year: '2006', title: 'Registered vendor to Dubai Dry Docks', desc: 'Expansion into major maritime infrastructure in the Middle East.' },
  { year: '2007', title: 'Registered vendor to Hanjin Heavy Industry', desc: 'Scaling industrial capacity for massive manufacturing facilities.' },
  { year: '2009', title: 'Registered vendor to Qatar Petroleum', desc: 'Precision engineering support for global energy conglomerates.' },
  { year: '2013', title: 'Registered vendor to AG&P', desc: 'Specialized maritime engineering and fabrication partnerships.' },
  { year: '2014', title: 'Registered vendor to Shell', desc: 'Exhaustive certification for high-risk global energy project implementation.' },
  { year: '2015', title: 'Registered vendor to MHPS (Mitsubishi Power)', desc: 'Technical excellence in power plant lifecycle management.' },
  { year: '2018', title: 'Registered vendor to 1590 Energy', desc: 'Registered for exhaust pipe and fuel line works with 1590 Energy.' },
  { year: '2018', title: 'Registered vendor to Siemens Energy', desc: 'Registered for blasting, painting, and shutdown works with Siemens Energy.' },
  { year: '2025', title: 'Registered vendor to IMI', desc: 'Alignment with International Maritime Industries for specialized structural steel engineering and ship hull repair.' },
];

export const historyEngagements: HistoryEngagement[] = [
  {
    id: 'imi',
    name: 'International Maritime Industries (IMI)',
    shortName: 'IMI',
    summary: 'Ongoing support for large-scale maritime and naval infrastructure projects.',
    logo: assetPaths.partners.logos.imi,
    sector: 'Structural Steel & Ship Repair',
    galleryPath: '/history/gallery/imi',
    scopes: [
      { id: 'structural-steel', label: 'Structural Steel' },
      { id: 'ship-repair', label: 'Ship Repair' },
    ],
  },
  {
    id: 'siemens-energy',
    name: 'Siemens Energy',
    shortName: 'Siemens Energy',
    summary: 'Engineering maintenance and lifecycle support for turbine systems.',
    logo: assetPaths.partners.logos.siemensEnergy,
    sector: 'Electromechanical Installation',
    galleryPath: '/history/gallery/siemens-energy',
    scopes: [
      { id: 'blasting', label: 'Blasting' },
    ],
  },
  {
    id: '1590-energy',
    name: '1590 Energy Corp',
    shortName: '1590 Energy Corp',
    summary: 'Operational support for power generation and grid systems.',
    logo: assetPaths.partners.logos.energy1590,
    sector: 'Power Generation Support',
    galleryPath: '/history/gallery/1590-energy',
    scopes: [
      { id: 'pipe-fabrication', label: 'Pipe Fabrication' },
      { id: 'scaffolding', label: 'Scaffolding' },
      { id: 'fuel-line', label: 'Fuel Line' },
    ],
  },
];
