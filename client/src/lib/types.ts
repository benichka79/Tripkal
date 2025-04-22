export interface SearchFormData {
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  departDate: Date | undefined;
  returnDate: Date | undefined;
  travelers: {
    adults: number;
    children: number;
    infants: number;
  };
  cabinClass: 'Economy' | 'PremiumEconomy' | 'Business' | 'First';
  nearbyAirports: boolean;
  directFlights: boolean;
}

export type SearchType = 'flights' | 'hotels' | 'carRental';

export interface Destination {
  id: number;
  name: string;
  country: string;
  countryCode: string;
  airportCode: string;
  imageUrl: string;
}

export interface Flight {
  id: number;
  originId: number;
  destinationId: number;
  airline: string;
  price: number;
  departureDate: Date;
  returnDate?: Date;
  duration: number;
  stopCount: number;
  isDirect: boolean;
}

export interface Hotel {
  id: number;
  destinationId: number;
  name: string;
  stars: number;
  pricePerNight: number;
  imageUrl: string;
  amenities: string[];
}

export interface CarRental {
  id: number;
  destinationId: number;
  company: string;
  carType: string;
  pricePerDay: number;
  imageUrl: string;
  features: string[];
  pickupLocation: string;
}

export interface InternationalSite {
  countryCode: string;
  flagUrl: string;
  name: string;
}
