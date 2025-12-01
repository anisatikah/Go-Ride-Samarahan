// This global declaration makes the Leaflet 'L' object available to TypeScript
// without needing to import it, as it's loaded from a CDN.
declare global {
  const L: any;
}

export type View = 'home' | 'booking' | 'confirmation' | 'admin';

export interface BookingDetails {
    pickupAddress: string;
    destinationAddress: string;
    passengers: number;
    distance: number;
    fare: number;
}
