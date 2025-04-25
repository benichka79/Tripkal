declare module 'amadeus' {
  export default class Amadeus {
    constructor(options: {
      clientId: string;
      clientSecret: string;
      hostname?: string;
    });

    static location: {
      ANY: string;
      AIRPORT: string;
      CITY: string;
    };

    referenceData: {
      locations: {
        get(params: {
          keyword: string;
          subType?: string;
          page?: { limit: number };
          view?: string;
        }): Promise<{
          data: Array<{
            id: string;
            iataCode: string;
            name: string;
            address: {
              cityName: string;
              countryName: string;
            };
            subType: string;
          }>;
        }>;
      };
    };

    shopping: {
      flightOffersSearch: {
        get(params: {
          originLocationCode: string;
          destinationLocationCode: string;
          departureDate: string;
          returnDate?: string;
          adults: number;
          travelClass?: string;
          currencyCode?: string;
          max?: number;
        }): Promise<{
          data: Array<any>;
        }>;
      };
    };
  }
} 