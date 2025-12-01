import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { BookingDetails } from '../types.ts';
import { BASE_FARE, RATE_PER_KM, DISCOUNT_THRESHOLD, DISCOUNT_PERCENTAGE } from '../constants.ts';

interface BookingProps {
  onBookingConfirmed: (details: BookingDetails) => void;
}

const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};

const createPinIcon = (color: string) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="40px" height="40px" style="filter: drop-shadow(0 2px 3px rgba(0,0,0,0.5));">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>`;
    return L.divIcon({
        html: svg,
        className: 'bg-transparent border-0',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
};

const AvailabilityToggle: React.FC<{ available: boolean; setAvailable: (v: boolean) => void }> = ({ available, setAvailable }) => (
    <div className="flex items-center justify-between bg-gray-800/50 p-3 rounded-lg">
        <span className="font-medium text-light-gray">Driver Availability</span>
        <button onClick={() => setAvailable(!available)} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${available ? 'bg-green-500' : 'bg-gray-600'}`}>
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${available ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
    </div>
);

export default function Booking({ onBookingConfirmed }: BookingProps) {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<any>(null);
    const pickupMarkerRef = useRef<any>(null);
    const destMarkerRef = useRef<any>(null);
    const geocoderRef = useRef<any>(null);

    const [isDriverAvailable, setIsDriverAvailable] = useState(true);
    const [pickupCoords, setPickupCoords] = useState({ lat: 1.4665, lng: 110.4472 }); // UNIMAS
    const [destCoords, setDestCoords] = useState({ lat: 1.4833, lng: 110.4229 }); // Aiman Mall
    
    const [pickupAddress, setPickupAddress] = useState('');
    const [destinationAddress, setDestinationAddress] = useState('');
    const [tempPickup, setTempPickup] = useState('');
    const [tempDest, setTempDest] = useState('');

    const [passengers, setPassengers] = useState(1);
    const [distance, setDistance] = useState<number | null>(null);
    const [fare, setFare] = useState<number | null>(null);
    const [error, setError] = useState('');

    const reverseGeocode = useCallback((latlng: { lat: number, lng: number }, type: 'pickup' | 'destination') => {
        const setter = type === 'pickup' ? setPickupAddress : setDestinationAddress;
        const tempSetter = type === 'pickup' ? setTempPickup : setTempDest;
        setter('Fetching address...');
        geocoderRef.current.reverse(latlng, mapRef.current.options.crs.scale(mapRef.current.getZoom()), (results: any) => {
            if (results && results.length > 0) {
                const address = results[0].name;
                setter(address);
                tempSetter(address);
            } else {
                setter('Could not find address');
                tempSetter('Could not find address');
            }
        });
    }, []);

    useEffect(() => {
        if (mapContainerRef.current && !mapRef.current) {
            mapRef.current = L.map(mapContainerRef.current).setView([1.475, 110.44], 14);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
                subdomains: 'abcd',
                maxZoom: 20
            }).addTo(mapRef.current);

            geocoderRef.current = L.Control.Geocoder.nominatim();

            const greenPin = createPinIcon('#22c55e');
            const redPin = createPinIcon('#ef4444');

            pickupMarkerRef.current = L.marker(pickupCoords, { icon: greenPin, draggable: true })
                .addTo(mapRef.current)
                .bindPopup('<b>Pickup Location</b>').on('dragend', (e) => {
                    const newLatLng = e.target.getLatLng();
                    setPickupCoords({ lat: newLatLng.lat, lng: newLatLng.lng });
                });

            destMarkerRef.current = L.marker(destCoords, { icon: redPin, draggable: true })
                .addTo(mapRef.current)
                .bindPopup('<b>Destination</b>').on('dragend', (e) => {
                    const newLatLng = e.target.getLatLng();
                    setDestCoords({ lat: newLatLng.lat, lng: newLatLng.lng });
                });
            
            reverseGeocode(pickupCoords, 'pickup');
            reverseGeocode(destCoords, 'destination');
        }
        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, [reverseGeocode]);

    useEffect(() => {
        reverseGeocode(pickupCoords, 'pickup');
        if (pickupMarkerRef.current) pickupMarkerRef.current.setLatLng(pickupCoords);
    }, [pickupCoords, reverseGeocode]);

    useEffect(() => {
        reverseGeocode(destCoords, 'destination');
        if (destMarkerRef.current) destMarkerRef.current.setLatLng(destCoords);
    }, [destCoords, reverseGeocode]);

    useEffect(() => {
        const dist = haversineDistance(pickupCoords.lat, pickupCoords.lng, destCoords.lat, destCoords.lng);
        setDistance(parseFloat(dist.toFixed(1)));

        let calculatedFare = BASE_FARE + dist * RATE_PER_KM;
        if (passengers >= DISCOUNT_THRESHOLD) {
            calculatedFare *= (1 - DISCOUNT_PERCENTAGE);
        }
        setFare(parseFloat(calculatedFare.toFixed(2)));
    }, [pickupCoords, destCoords, passengers]);

    const handleAddressSearch = (type: 'pickup' | 'destination') => {
        const address = type === 'pickup' ? tempPickup : tempDest;
        if (!address) return;
        setError('');
        geocoderRef.current.geocode(address + ', Sarawak, Malaysia', (results: any) => {
            if (results && results.length > 0) {
                const { center, name } = results[0];
                const latlng = { lat: center.lat, lng: center.lng };
                if (type === 'pickup') {
                    setPickupCoords(latlng);
                    setPickupAddress(name);
                } else {
                    setDestCoords(latlng);
                    setDestinationAddress(name);
                }
                mapRef.current.panTo(latlng);
            } else {
                setError(`Could not find address: ${address}`);
            }
        });
    };

    const handleConfirmBooking = () => {
        if (!pickupAddress || !destinationAddress || distance === null || fare === null || pickupAddress.includes('Fetching') || destinationAddress.includes('Fetching')) {
            setError('Please set valid pickup and destination points.');
            return;
        }
        if (!isDriverAvailable) {
            setError('Drivers are currently busy. Please try again later.');
            return;
        }
        setError('');
        onBookingConfirmed({
            pickupAddress,
            destinationAddress,
            passengers,
            distance,
            fare,
        });
    };

    return (
        <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">Plan Your Ride</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                <motion.div 
                    className="md:col-span-2 bg-dark-blue-light p-6 rounded-xl shadow-lg flex flex-col space-y-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <AvailabilityToggle available={isDriverAvailable} setAvailable={setIsDriverAvailable} />
                    
                    <div className="relative">
                        <label htmlFor="pickup" className="block text-sm font-medium text-light-gray mb-2">Pickup Location</label>
                        <input id="pickup" type="text" value={tempPickup} onChange={e => setTempPickup(e.target.value)} onBlur={() => handleAddressSearch('pickup')} placeholder="Search or drag green pin" className="w-full bg-gray-800 border border-gray-600 text-white rounded-lg p-3 pr-10 focus:ring-accent-gold focus:border-accent-gold" />
                        <button onClick={() => handleAddressSearch('pickup')} className="absolute right-2 top-9 text-gray-400 hover:text-accent-gold"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /></svg></button>
                    </div>

                    <div className="relative">
                        <label htmlFor="destination" className="block text-sm font-medium text-light-gray mb-2">Destination</label>
                        <input id="destination" type="text" value={tempDest} onChange={e => setTempDest(e.target.value)} onBlur={() => handleAddressSearch('destination')} placeholder="Search or drag red pin" className="w-full bg-gray-800 border border-gray-600 text-white rounded-lg p-3 pr-10 focus:ring-accent-gold focus:border-accent-gold" />
                        <button onClick={() => handleAddressSearch('destination')} className="absolute right-2 top-9 text-gray-400 hover:text-accent-gold"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /></svg></button>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-light-gray mb-2">Passengers</label>
                        <div className="flex space-x-2">
                            {[1, 2, 3].map(pax => (
                                <button key={pax} onClick={() => setPassengers(pax)} className={`flex-1 py-3 font-bold rounded-lg transition-colors ${passengers === pax ? 'bg-accent-gold text-primary-dark' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>{pax}</button>
                            ))}
                        </div>
                        {passengers >= DISCOUNT_THRESHOLD && <p className="text-accent-gold text-xs mt-2 font-medium">🎉 10% discount applied for {DISCOUNT_THRESHOLD}+ passengers!</p>}
                    </div>

                    <div className="flex-grow"></div>

                    <div className="bg-gray-800/50 p-4 rounded-lg space-y-3">
                        <div className="flex justify-between items-center text-lg">
                            <span className="text-light-gray">Distance:</span>
                            <span className="font-bold text-white">{distance !== null ? `${distance} km` : '- km'}</span>
                        </div>
                        <div className="flex justify-between items-center text-2xl border-t border-gray-600 pt-3 mt-3">
                            <span className="text-light-gray">Est. Fare:</span>
                            <span className="font-bold text-accent-gold">{fare !== null ? `RM ${fare.toFixed(2)}` : 'RM -'}</span>
                        </div>
                    </div>

                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}

                    <button onClick={handleConfirmBooking} disabled={!fare || !isDriverAvailable} className="w-full bg-accent-gold text-primary-dark font-bold py-3 px-6 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-accent-gold-dark focus:outline-none focus:ring-4 focus:ring-accent-gold focus:ring-opacity-50 disabled:bg-gray-500 disabled:text-gray-300 disabled:scale-100 disabled:cursor-not-allowed">
                        {isDriverAvailable ? 'Confirm Booking' : 'Drivers Busy'}
                    </button>
                </motion.div>

                <motion.div 
                    className="md:col-span-3 rounded-xl shadow-lg overflow-hidden h-[50vh] md:h-full min-h-[400px] bg-gray-800"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div ref={mapContainerRef} className="w-full h-full" />
                </motion.div>
            </div>
        </div>
    );
}
