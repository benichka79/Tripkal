import dotenv from 'dotenv';
import { join } from 'path';

// Load environment variables from the root directory
dotenv.config({ path: join(__dirname, '..', '.env') });

export const config = {
  database: {
    url: process.env.DATABASE_URL,
  },
  amadeus: {
    clientId: process.env.AMADEUS_CLIENT_ID,
    clientSecret: process.env.AMADEUS_CLIENT_SECRET,
    env: process.env.AMADEUS_ENV,
  },
};

if (!config.database.url) {
  throw new Error('DATABASE_URL environment variable is not set');
}

export default config; 