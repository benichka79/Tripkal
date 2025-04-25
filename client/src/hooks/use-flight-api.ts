import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

export interface SearchParams {
  originLocationCode: string;
  destinationLocationCode: string;
  departureDate: string;
  returnDate?: string;
  adults?: number;
  children?: number;
  infants?: number;
  travelClass?: 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';
  nonStop?: boolean;
  currencyCode?: string;
  max?: number;
}

export interface Airport {
  type: string;
  subType: string;
  name: string;
  detailedName: string;
  id: string;
  iataCode: string;
  address: {
    cityName: string;
    cityCode: string;
    countryName: string;
    countryCode: string;
  };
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
}

export function useSearchAirports(keyword: string | null) {
  return useQuery<AirportResponse>({
    queryKey: ['airports', keyword],
    queryFn: async () => {
      if (!keyword || keyword.length < 2) {
        return { data: [] } as AirportResponse;
      }
      console.log('Searching airports with keyword:', keyword);
      const url = `/api/amadeus/airports?keyword=${encodeURIComponent(keyword)}`;
      console.log('API request URL:', url);
      try {
        const result = await apiRequest<AirportResponse>(url);
        console.log('Airport search result:', result);
        return result;
      } catch (error) {
        console.error('Airport search error:', error);
        // Return empty data on error to prevent UI breaking
        return { data: [] } as AirportResponse;
      }
    },
    enabled: !!keyword && keyword.length >= 2,
    staleTime: 1000 * 60 * 5, // Cache results for 5 minutes
    refetchOnWindowFocus: false,
  });
}

export function useSearchFlights(params: SearchParams | null) {
  return useQuery<{ data: FlightOffersResponse } | null>({
    queryKey: ['flights', params],
    queryFn: async () => {
      if (!params) return null;
      
      // Map parameters to server's expected format
      const serverParams = {
        origin: params.originLocationCode,
        destination: params.destinationLocationCode,
        departureDate: params.departureDate,
        returnDate: params.returnDate,
        adults: params.adults?.toString() || '1',
        children: params.children?.toString() || '0',
        infants: params.infants?.toString() || '0',
        travelClass: params.travelClass || 'ECONOMY',
        nonStop: params.nonStop?.toString() || 'false',
        currencyCode: params.currencyCode || 'USD',
        maxResults: params.max?.toString() || '5'
      };
      
      // Convert params to query string
      const queryParams = new URLSearchParams();
      Object.entries(serverParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
      
      try {
        const result = await apiRequest<{ data: FlightOffersResponse }>(`/api/amadeus/flights/search?${queryParams.toString()}`);
        return result;
      } catch (error) {
        console.error('Flight search error:', error);
        throw error;
      }
    },
    enabled: !!params,
    staleTime: 1000 * 60 * 10, // Cache results for 10 minutes
    refetchOnWindowFocus: false,
  });
}