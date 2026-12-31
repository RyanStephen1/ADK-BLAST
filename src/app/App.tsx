import { Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col min-h-screen font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-300 focus:rounded-sm focus:bg-primary focus:px-6 focus:py-3 focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollToTop />
        <Navbar />
        <main id="main-content" className="grow outline-none" tabIndex={-1}>
          <Suspense fallback={<div className="min-h-screen bg-on-background" aria-busy="true" />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
