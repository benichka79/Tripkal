import { readFileSync } from 'fs';
import { join } from 'path';

// Load API specifications
const flightOffersPrice = JSON.parse(
  readFileSync(
    join(__dirname, '../specs/amadeus/flight-offers-price.json'),
    'utf-8'
  )
);

const flightOffersSearch = JSON.parse(
  readFileSync(
    join(__dirname, '../specs/amadeus/flight-offers-search.json'),
    'utf-8'
  )
);

const flightCreateOrders = JSON.parse(
  readFileSync(
    join(__dirname, '../specs/amadeus/flight-create-orders.json'),
    'utf-8'
  )
);

// Export the specifications for use in other files
export const amadeusSpecs = {
  flightOffersPrice,
  flightOffersSearch,
  flightCreateOrders
};

// Define TypeScript interfaces based on the specs
export interface FlightSearchParams {
  originLocationCode: string;
  destinationLocationCode: string;
  departureDate: string;
  adults?: number;
  children?: number;
  infants?: number;
  travelClass?: 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';
  currencyCode?: string;
  max?: number;
}

export interface FlightPricingParams {
  flightOffers: any[];
  include?: string[];
}

export interface FlightOrderParams {
  flightOffers: any[];
  travelers: any[];
  remarks?: {
    general: Array<{
      subType: string;
      text: string;
    }>;
  };
} 