import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import { historyEngagements } from '../content/history';
import App from './App';

const HomePage = lazy(() => import('../pages/HomePage'));
const ServicesPage = lazy(() => import('../pages/ServicesPage'));
const HistoryPage = lazy(() => import('../pages/HistoryPage'));
const EngagementGalleryPage = lazy(() => import('../pages/EngagementGalleryPage'));
const CertificationsPage = lazy(() => import('../pages/CertificationsPage'));
const PartnersPage = lazy(() => import('../pages/PartnersPage'));
const PrivacyPolicyPage = lazy(() => import('../pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('../pages/TermsOfServicePage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

type ExtendedRouteObject = RouteObject & {
  getStaticPaths?: () => string[] | Promise<string[]>;
  children?: ExtendedRouteObject[];
};

export const routes: ExtendedRouteObject[] = [
  {
    element: <App />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/history', element: <HistoryPage /> },
      {
        path: '/history/gallery/:engagementId',
        element: <EngagementGalleryPage />,
        getStaticPaths: () => historyEngagements.map((e) => `/history/gallery/${e.id}`),
      },
      { path: '/certifications', element: <CertificationsPage /> },
      { path: '/partners', element: <PartnersPage /> },
      { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
      { path: '/terms-of-service', element: <TermsOfServicePage /> },
      // Prerendered to 404.html, which the host serves for unknown URLs.
      { path: '/404', element: <NotFoundPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
