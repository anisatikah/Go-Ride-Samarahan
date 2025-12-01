import React from 'react';
import { motion } from 'framer-motion';
import { BookingDetails } from '../types.ts';

interface ConfirmationProps {
  details: BookingDetails | null;
  onNewBooking: () => void;
}

const InfoRow: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="flex justify-between items-start py-3 border-b border-gray-700 gap-4">
    <span className="text-light-gray flex-shrink-0">{label}</span>
    <span className="font-bold text-white text-right">{value}</span>
  </div>
);

export default function Confirmation({ details, onNewBooking }: ConfirmationProps) {
  if (!details) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-white mb-4">No Booking Found</h2>
        <p className="text-light-gray mb-6">It seems you haven't made a booking yet.</p>
        <button
          onClick={onNewBooking}
          className="bg-accent-gold text-primary-dark font-bold py-3 px-8 rounded-full text-md transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-accent-gold-dark focus:outline-none focus:ring-4 focus:ring-accent-gold focus:ring-opacity-50"
        >
          Book a Ride
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <div className="bg-green-500/20 text-green-300 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Booking Confirmed!</h2>
        <p className="text-light-gray mb-8">Your ride is on its way. Please review your booking details below.</p>

        <div className="bg-dark-blue-light p-6 rounded-xl shadow-lg text-left mb-8">
          <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-600 pb-2">Booking Summary</h3>
          <div className="space-y-2">
            <InfoRow label="Pickup" value={details.pickupAddress} />
            <InfoRow label="Destination" value={details.destinationAddress} />
            <InfoRow label="Passengers" value={details.passengers} />
            <InfoRow label="Distance" value={`${details.distance} km`} />
            <div className="flex justify-between items-center py-4 text-2xl">
              <span className="text-light-gray">Total Fare</span>
              <span className="font-bold text-accent-gold">RM {details.fare.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => alert('Payment feature is for UI demonstration only.')}
              className="bg-accent-gold text-primary-dark font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-accent-gold-dark focus:outline-none focus:ring-4 focus:ring-accent-gold focus:ring-opacity-50 shadow-lg shadow-accent-gold/20"
            >
              Pay Now
            </button>
            <button
              onClick={onNewBooking}
              className="bg-gray-700 text-white font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50"
            >
              Make Another Booking
            </button>
        </div>
      </motion.div>
    </div>
  );
}
