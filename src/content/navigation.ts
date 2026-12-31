import type { OfficeLocation, SiteLink } from '../types/content';
import { serviceCategories } from './services';

export const serviceLinks: SiteLink[] = serviceCategories.map(({ id, title }) => ({ label: title, to: `/services#${id}` }));

export const pageLinks: SiteLink[] = [
  { label: 'Partners', to: '/partners' },
  { label: 'History', to: '/history' },
  { label: 'Certifications', to: '/certifications' },
];

export const legalLinks: SiteLink[] = [
  { label: 'Privacy policy', to: '/privacy-policy' },
  { label: 'Terms of service', to: '/terms-of-service' },
];

export const offices: OfficeLocation[] = [
  {
    name: 'Korea',
    address: '19, Beobwonnam-ro 15beon-gil, Yeonje-gu, Busan, S. Korea',
    phone: '+82-10-7216-6776',
    email: 'klare@adknprotech.com',
  },
  {
    name: 'Saudi Arabia',
    address: '2837, B13, Tebah District, Al Jubail, Saudi Arabia',
    phone: '+966-50-285-4880',
    email: 'sales@adknprotech.com',
  },
  {
    name: 'Philippines',
    address: 'Sitio Bulihan, Tabangao Ambulong, Batangas City, Philippines',
    phone: '+63-917-117-6242',
    email: 'sales@prontech1.com',
  },
  {
    name: 'Bahrain',
    address: 'Office 31, Al Tajer Building 2582, 3rd Floor, Road 3647, Block 436, Seef Area',
    email: 'sales@globalprotech.net',
  },
];
