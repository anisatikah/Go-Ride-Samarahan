
import React from 'react';
import { motion } from 'framer-motion';

interface HomeProps {
  onBookNow: () => void;
}

const CarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-accent-gold" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
    </svg>
);

export default function Home({ onBookNow }: HomeProps) {
  return (
    <div className="text-center flex flex-col items-center justify-center min-h-[70vh] py-12">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
      >
        <CarIcon />
      </motion.div>
      
      <motion.h1 
        className="text-4xl md:text-6xl font-black text-white mt-6 mb-4"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Your Campus Ride, <span className="text-accent-gold">Simplified</span>.
      </motion.h1>
      
      <motion.p 
        className="max-w-2xl mx-auto text-lg md:text-xl text-light-gray mb-8"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        Fast, affordable, and reliable rides for students of UNIMAS, UiTM, and IPG Samarahan. Get where you need to go, hassle-free.
      </motion.p>
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <button
          onClick={onBookNow}
          className="bg-accent-gold text-primary-dark font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-accent-gold-dark focus:outline-none focus:ring-4 focus:ring-accent-gold focus:ring-opacity-50 shadow-lg shadow-accent-gold/20"
          aria-label="Book a ride now"
        >
          Book Now
        </button>
      </motion.div>
    </div>
  );
}
