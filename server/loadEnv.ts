import { config } from 'dotenv';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const result = config({ path: join(__dirname, '..', '.env') });

if (result.error) {
  throw new Error('Failed to load .env file');
}

// Verify DATABASE_URL is loaded
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set in .env file');
}

console.log('Environment variables loaded successfully'); 