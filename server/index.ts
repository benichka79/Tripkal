import express from 'express';
import { createServer as createViteServer } from 'vite';
import { join } from 'path';
import amadeusRouter from './api/amadeus';
import dotenv from 'dotenv';
import http from 'http';

// Load environment variables
dotenv.config();

async function createServer() {
  const app = express();
  
  // Add JSON parsing middleware
  app.use(express.json());
  
  // Add request logging
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
  });

  // Mount API routes BEFORE Vite middleware
  app.use('/api/amadeus', (req, res, next) => {
    console.log('Amadeus API request:', {
      method: req.method,
      url: req.url,
      query: req.query
    });
    return amadeusRouter(req, res, next);
  });

  // Create Vite server in middleware mode and mount AFTER API routes
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa'
  });

  app.use(vite.middlewares);

  const port = 3000;
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log('API endpoint available at:', `http://localhost:${port}/api/amadeus/airports?keyword=TLV`);
  });
}

createServer().catch((err) => {
  console.error('Error starting server:', err);
  process.exit(1);
});
