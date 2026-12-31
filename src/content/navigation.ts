import type { OfficeLocation, SiteLink } from '../types/content';

export const servicesLink: SiteLink = { label: 'Core Expertise', to: '/services' };

export const serviceLinks: SiteLink[] = [
  { label: 'Surface Preparation', to: '/services#surface-preparation' },
  { label: 'Surface Treatment', to: '/services#surface-treatment' },
  { label: 'Piping Systems And Integrated Solutions', to: '/services#piping' },
  { label: 'Structural Steel Engineering', to: '/services#structural-steel' },
  { label: 'Industrial Insulation & Operations', to: '/services#insulation' },
  { label: 'Scaffolding', to: '/services#scaffolding' },
  { label: 'Electromechanical Installation & Commissioning', to: '/services#electromechanical' },
  { label: 'Operational Support & Asset Management', to: '/services#operational-support' },
];

export const pageLinks: SiteLink[] = [
  { label: 'Partner Network', to: '/partners' },
  { label: 'Our Legacy', to: '/history' },
  { label: 'Quality & Standards', to: '/certifications' },
];

export const quickLinks: SiteLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Core Expertise', to: '/services' },
  { label: 'Partner Network', to: '/partners' },
  { label: 'Our Legacy', to: '/history' },
  { label: 'Quality & Standards', to: '/certifications' },
  { label: 'Start Project Request', to: '/#contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms-of-service' },
];

export const offices: OfficeLocation[] = [
  {
    name: 'Korea Office',
    address: '19, Beobwonnam-ro 15beon-gil, Yeonje-gu, Busan, S. Korea',
    phone: '+82-10-7216-6776',
    email: 'klare@adknprotech.com',
  },
  {
    name: 'Saudi Arabia Office',
    address: '2837, B13, Tebah District, Al Jubail, Saudi Arabia',
    phone: '+966-50-285-4880',
    email: 'sales@adknprotech.com',
  },
  {
    name: 'Philippine Office',
    address: 'Sitio Bulihan, Tabangao Ambulong, Batangas City, Philippines',
    phone: '+63-917-117-6242',
    email: 'sales@prontech1.com',
  },
  {
    name: 'Bahrain Office',
    address: 'Office 31, Al Tajer Building 2582, 3rd Floor, Road 3647, Block 436, Seef Area',
    email: 'sales@globalprotech.net',
  },
];
