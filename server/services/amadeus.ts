import axios from 'axios';

const AMADEUS_API_KEY = process.env.AMADEUS_API_KEY;
const AMADEUS_API_SECRET = process.env.AMADEUS_API_SECRET;
const AMADEUS_BASE_URL = 'https://test.api.amadeus.com'; // Using test endpoint initially, change to production later

interface AmadeusToken {
  access_token: string;
  expires_in: number;
  expiresAt?: number;
}

// Keep token in memory
let currentToken: AmadeusToken | null = null;

/**
 * Get or refresh the Amadeus access token
 */
async function getToken(): Promise<string> {
  // Check if token exists and is not expired (with 30s buffer)
  const now = Date.now();
  if (currentToken && currentToken.expiresAt && currentToken.expiresAt > now + 30000) {
    console.log('Using existing Amadeus token (valid until:', new Date(currentToken.expiresAt).toISOString(), ')');
    return currentToken.access_token;
  }

  // Otherwise, get a new token
  console.log('Getting new Amadeus token. API Key exists:', !!AMADEUS_API_KEY, 'API Secret exists:', !!AMADEUS_API_SECRET);
  try {
    const params = new URLSearchParams();
    params.append('grant_type', 'client_credentials');
    params.append('client_id', AMADEUS_API_KEY!);
    params.append('client_secret', AMADEUS_API_SECRET!);

    console.log('Making token request to Amadeus API');
    const response = await axios.post(
      `${AMADEUS_BASE_URL}/v1/security/oauth2/token`,
      params,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );

    // Calculate token expiration time
    const expiresAt = Date.now() + response.data.expires_in * 1000;
    currentToken = { ...response.data, expiresAt };
    
    console.log('Received new Amadeus token, valid until:', new Date(expiresAt).toISOString());
    return currentToken?.access_token || '';
  } catch (error) {
    console.error('Error fetching Amadeus token:', error);
    throw new Error('Failed to authenticate with Amadeus API');
  }
}

/**
 * Make a request to the Amadeus API
 */
async function makeRequest<T>(
  method: 'GET' | 'POST',
  endpoint: string,
  params?: Record<string, any>,
  data?: any
): Promise<T> {
  try {
    const token = await getToken();
    
    const response = await axios({
      method,
      url: `${AMADEUS_BASE_URL}${endpoint}`,
      headers: {
        'Authorization': `Bearer ${token}`
      },
      params,
      data
    });

    return response.data as T;
  } catch (error: any) {
    console.error('Amadeus API Error:', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Search for flights
 */
export async function searchFlights(params: FlightSearchParams) {
  return makeRequest<FlightOffersResponse>(
    'GET',
    '/v2/shopping/flight-offers',
    params
  );
}

/**
 * Fetch available airports
 */
export async function searchAirports(keyword: string) {
  console.log('Amadeus service: searchAirports called with keyword:', keyword);
  try {
    const result = await makeRequest<AirportResponse>(
      'GET',
      '/v1/reference-data/locations',
      {
        subType: 'AIRPORT,CITY',
        keyword,
        'page[limit]': 10 
      }
    );
    console.log('Amadeus service: successfully received airports result');
    return result;
  } catch (error) {
    console.error('Amadeus service: error in searchAirports:', error);
    throw error;
  }
}

// Type definitions for the Amadeus API

export interface FlightSearchParams {
  originLocationCode: string;
  destinationLocationCode: string;
  departureDate: string; // ISO format: YYYY-MM-DD
  returnDate?: string; // ISO format: YYYY-MM-DD
  adults: number;
  children?: number;
  infants?: number;
  travelClass?: 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';
  includedAirlineCodes?: string;
  excludedAirlineCodes?: string;
  nonStop?: boolean;
  currencyCode?: string;
  maxPrice?: number;
  max?: number; // Maximum number of results
}

export interface FlightOffersResponse {
  data: FlightOffer[];
  dictionaries: {
    locations: { [code: string]: Location };
    aircraft: { [code: string]: string };
    currencies: { [code: string]: string };
    carriers: { [code: string]: string };
  };
  meta: {
    count: number;
    links?: {
      self: string;
    };
  };
}

export interface FlightOffer {
  type: string;
  id: string;
  source: string;
  instantTicketingRequired: boolean;
  nonHomogeneous: boolean;
  oneWay: boolean;
  lastTicketingDate: string;
  numberOfBookableSeats: number;
  itineraries: Itinerary[];
  price: Price;
  pricingOptions: {
    fareType: string[];
    includedCheckedBagsOnly: boolean;
  };
  validatingAirlineCodes: string[];
  travelerPricings: TravelerPricing[];
}

export interface Itinerary {
  duration: string;
  segments: Segment[];
}

export interface Segment {
  departure: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  arrival: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  carrierCode: string;
  number: string;
  aircraft: {
    code: string;
  };
  operating: {
    carrierCode: string;
  };
  duration: string;
  id: string;
  numberOfStops: number;
  blacklistedInEU: boolean;
}

export interface Price {
  currency: string;
  total: string;
  base: string;
  fees: {
    amount: string;
    type: string;
  }[];
  grandTotal: string;
}

export interface TravelerPricing {
  travelerId: string;
  fareOption: string;
  travelerType: string;
  price: {
    currency: string;
    total: string;
    base: string;
  };
  fareDetailsBySegment: {
    segmentId: string;
    cabin: string;
    fareBasis: string;
    class: string;
    includedCheckedBags: {
      quantity: number;
    };
  }[];
}

export interface Location {
  cityCode: string;
  countryCode: string;
}

export interface AirportResponse {
  data: Airport[];
  meta: {
    count: number;
    links: {
      self: string;
    };
  };
}

export interface Airport {
  type: string;
  subType: string;
  name: string;
  detailedName: string;
  id: string;
  self: {
    href: string;
    methods: string[];
  };
  iataCode: string;
  address: {
    cityName: string;
    cityCode: string;
    countryName: string;
    countryCode: string;
    regionCode: string;
  };
  analytics?: {
    travelers: {
      score: number;
    };
  };
}