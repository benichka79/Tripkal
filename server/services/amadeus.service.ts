import Amadeus from 'amadeus';
import dotenv from 'dotenv';

dotenv.config();

const AMADEUS_CLIENT_ID = process.env.AMADEUS_CLIENT_ID;
const AMADEUS_CLIENT_SECRET = process.env.AMADEUS_CLIENT_SECRET;

if (!AMADEUS_CLIENT_ID || !AMADEUS_CLIENT_SECRET) {
  throw new Error('Amadeus API credentials are not configured');
}

console.log('Initializing Amadeus with client ID:', AMADEUS_CLIENT_ID);

export class AmadeusService {
  private amadeus: Amadeus;

  constructor() {
    this.amadeus = new Amadeus({
      clientId: AMADEUS_CLIENT_ID,
      clientSecret: AMADEUS_CLIENT_SECRET,
      hostname: process.env.AMADEUS_ENV === 'production' ? 'production' : 'test'
    });
  }

  pload  }
  }

  // ... rest of your methods
}

export const amadeusService = new AmadeusService(); 