import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';

function App() {
  return (
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-300 focus:bg-navy focus:px-6 focus:py-3 focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollToTop />
        <Navbar />
        <main id="main-content" className="grow outline-none" tabIndex={-1}>
          <Suspense fallback={<div className="min-h-screen bg-white" aria-busy="true" />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>
  );
}

export default App;
