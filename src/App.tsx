import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { VenueDetail } from './pages/VenueDetail';
import { CalendarPage } from './pages/CalendarPage';
import { BookingPage } from './pages/BookingPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { FAQ } from './pages/FAQ';
import { Contact } from './pages/Contact';
import { Prices } from './pages/Prices';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@/components/ui/tooltip';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <TooltipProvider>
        <ScrollToTop />
        <div className="min-h-screen bg-white flex flex-col font-sans text-gray-900 selection:bg-gray-900 selection:text-white">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/hallen" element={<VenueDetail />} />
              <Route path="/kalender" element={<CalendarPage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/kontakt" element={<Contact />} />
              <Route path="/priser" element={<Prices />} />
            </Routes>
          </main>
          <Footer />
          <Toaster position="top-center" richColors />
        </div>
      </TooltipProvider>
    </Router>
  );
}
