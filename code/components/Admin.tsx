
import React from 'react';
import { MOCK_BOOKINGS } from '../constants.ts';

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'bg-green-500/20 text-green-300';
    case 'In Progress':
      return 'bg-yellow-500/20 text-yellow-300';
    case 'Cancelled':
      return 'bg-red-500/20 text-red-300';
    default:
      return 'bg-gray-500/20 text-gray-300';
  }
};

export default function Admin() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">Admin Dashboard</h2>
      <p className="text-center text-light-gray mb-8">Live overview of all ride bookings. (This is a mock-up with static data)</p>
      
      <div className="bg-dark-blue-light rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-gray-800/50">
              <tr>
                <th scope="col" className="px-6 py-3">Booking ID</th>
                <th scope="col" className="px-6 py-3">Route</th>
                <th scope="col" className="px-6 py-3 text-center">Pax</th>
                <th scope="col" className="px-6 py-3 text-right">Fare (RM)</th>
                <th scope="col" className="px-6 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_BOOKINGS.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-700 hover:bg-gray-800/40 transition-colors">
                  <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">
                    {booking.id}
                  </th>
                  <td className="px-6 py-4">{booking.route}</td>
                  <td className="px-6 py-4 text-center">{booking.passengers}</td>
                  <td className="px-6 py-4 text-right font-mono">{booking.fare.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(booking.status)}`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
