
import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header.tsx';
import Home from './components/Home.tsx';
import Booking from './components/Booking.tsx';
import Confirmation from './components/Confirmation.tsx';
import Admin from './components/Admin.tsx';
import { View, BookingDetails } from './types.ts';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);

  const navigateTo = (view: View) => {
    window.scrollTo(0, 0);
    setCurrentView(view);
  };

  const handleBookingConfirmed = useCallback((details: BookingDetails) => {
    setBookingDetails(details);
    navigateTo('confirmation');
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onBookNow={() => navigateTo('booking')} />;
      case 'booking':
        return <Booking onBookingConfirmed={handleBookingConfirmed} />;
      case 'confirmation':
        return <Confirmation details={bookingDetails} onNewBooking={() => navigateTo('booking')} />;
      case 'admin':
        return <Admin />;
      default:
        return <Home onBookNow={() => navigateTo('booking')} />;
    }
  };

  return (
    <div className="min-h-screen bg-primary-dark font-sans text-light-gray">
      <Header currentView={currentView} navigateTo={navigateTo} />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Samarahan Rides. All rights reserved.</p>
      </footer>
    </div>
  );
}
