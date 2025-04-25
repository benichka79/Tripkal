import { Router } from 'express';
import Amadeus from 'amadeus';
import dotenv from 'dotenv';
import axios from 'axios';
import { amadeusSpecs, FlightSearchParams, FlightPricingParams, FlightOrderParams } from './types/amadeus';

dotenv.config();
const router = Router();

// Configuration check endpoint
router.get('/config', (req, res) => {
  const config = {
    clientIdPresent: !!process.env.AMADEUS_CLIENT_ID,
    clientIdFirstChars: process.env.AMADEUS_CLIENT_ID?.substring(0, 8),
    clientSecretPresent: !!process.env.AMADEUS_CLIENT_SECRET,
    clientSecretLength: process.env.AMADEUS_CLIENT_SECRET?.length,
    environment: process.env.AMADEUS_ENV || 'test'
  };

  console.log('Current Amadeus configuration:', config);
  res.json(config);
});

// Debug logging for environment
console.log('Initializing Amadeus with:', {
  clientId: process.env.AMADEUS_CLIENT_ID?.substring(0, 8) + '...',
  env: process.env.AMADEUS_ENV || 'test'
});

// Initialize Amadeus client with debug logging
const clientConfig = {
  clientId: process.env.AMADEUS_CLIENT_ID,
  clientSecret: process.env.AMADEUS_CLIENT_SECRET
};

console.log('Initializing Amadeus client with:', {
  clientIdPresent: !!clientConfig.clientId,
  clientIdLength: clientConfig.clientId?.length,
  clientSecretPresent: !!clientConfig.clientSecret,
  clientSecretLength: clientConfig.clientSecret?.length
});

// Create the Amadeus client instance
const amadeus = new Amadeus(clientConfig);

// Authentication test endpoint
router.get('/auth-test', async (req, res) => {
  try {
    console.log('Testing Amadeus authentication...');
    
    // Try to get an access token
    const authResponse = await amadeus.client.post('/v1/security/oauth2/token', {
      grant_type: 'client_credentials'
    });

    console.log('Auth response:', {
      status: authResponse.statusCode,
      data: authResponse.data
    });

    res.json({
      success: true,
      auth: authResponse.data
    });
  } catch (error: any) {
    console.error('Auth test error:', {
      message: error.message,
      code: error.code,
      data: error.response?.data,
      status: error.response?.status,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'Authentication test failed',
      details: error.message,
      apiError: error.response?.data
    });
  }
});

// Basic location search endpoint
router.get('/locations', async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword || typeof keyword !== 'string') {
      return res.status(400).json({ error: 'Keyword is required' });
    }

    console.log('Searching locations with:', { keyword });

    // Use the direct API endpoint
    const response = await amadeus.client.get('/v1/reference-data/locations', {
      params: {
        keyword,
        subType: 'AIRPORT',
        'page[limit]': 10,
        view: 'FULL'
      }
    });

    console.log('Location search response:', {
      status: response.statusCode,
      data: response.data
    });

    res.json({
      success: true,
      data: response.data
    });
  } catch (error: any) {
    console.error('Location search error:', {
      message: error.message,
      code: error.code,
      data: error.response?.data,
      status: error.response?.status,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'Location search failed',
      details: error.message,
      apiError: error.response?.data
    });
  }
});

// Status endpoint with more details
router.get('/status', async (req, res) => {
  try {
    // Test the token generation
    const token = await amadeus.authenticate();
    console.log('Authentication response:', token);
    
    res.json({
      clientId: process.env.AMADEUS_CLIENT_ID ? "Configured" : "Missing",
      clientSecret: process.env.AMADEUS_CLIENT_SECRET ? "Configured" : "Missing",
      environment: process.env.AMADEUS_ENV || 'test',
      nodeEnv: process.env.NODE_ENV,
      authenticated: token ? true : false,
      tokenType: token?.type,
      expiresIn: token?.expires_in
    });
  } catch (error: any) {
    console.error('Authentication error:', error);
    res.status(500).json({
      error: 'Authentication failed',
      details: error.message,
      response: error.response?.data
    });
  }
});

// Test search endpoint with detailed logging
router.get('/test-search', async (req, res) => {
  try {
    console.log('Testing location search with Paris...');
    
    // Log the request parameters
    const params = {
      keyword: 'PAR',
      subType: 'AIRPORT,CITY'
    };
    console.log('Request parameters:', params);

    const response = await amadeus.referenceData.locations.get(params);
    
    console.log('Amadeus test response:', {
      status: response.statusCode,
      data: response.data
    });

    res.json({
      success: true,
      data: response.data,
      status: response.statusCode
    });
  } catch (error: any) {
    console.error('Test search error:', {
      message: error.message,
      code: error.code,
      response: error.response?.data,
      status: error.response?.status,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'Test search failed',
      details: error.message,
      response: error.response?.data
    });
  }
});

// Test endpoint using their example
router.get('/test', async (req, res) => {
  try {
    console.log('Testing Amadeus API...');
    
    const response = await amadeus.referenceData.locations.get({
      keyword: 'PAR',
      subType: 'CITY'
    });
    
    console.log('API call successful:', {
      status: response.statusCode,
      dataLength: response.data?.length
    });
    
    res.json({
      success: true,
      data: response.data
    });
  } catch (error: any) {
    console.error('API test error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      description: error.description,
      response: error.response?.data,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'API test failed',
      details: {
        message: error.message,
        code: error.code,
        response: error.response?.data
      }
    });
  }
});

// Airport search endpoint
router.get('/airports', async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword || typeof keyword !== 'string') {
      return res.status(400).json({ error: 'Keyword is required' });
    }

    console.log('Searching airports with keyword:', keyword);

    const response = await amadeus.referenceData.locations.get({
      keyword,
      subType: 'AIRPORT',
      'page[limit]': 10,
      view: 'FULL'
    });

    console.log('Airport search response:', {
      status: response.statusCode,
      data: response.data
    });

    res.json({
      success: true,
      data: response.data
    });
  } catch (error: any) {
    console.error('Airport search error:', {
      message: error.message,
      code: error.code,
      data: error.response?.data,
      status: error.response?.status
    });
    
    res.status(500).json({
      error: 'Failed to search airports',
      details: error.message,
      apiError: error.response?.data
    });
  }
});

// Test endpoint that searches for flights
router.get('/flights/test', async (req, res) => {
  try {
    console.log('Testing flight search API...');
    
    // Search for flights from London to New York (known working example)
    const response = await amadeus.shopping.flightOffersSearch.get({
      originLocationCode: 'LON',
      destinationLocationCode: 'NYC',
      departureDate: '2024-05-01',
      adults: 1,
      max: 1
    });

    console.log('Flight search response:', {
      status: response.statusCode,
      dataLength: response.data?.length,
      firstResult: response.data?.[0]
    });

    res.json({
      success: true,
      data: response.data
    });
  } catch (error: any) {
    console.error('Flight search error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      response: error.response?.data,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'Flight search failed',
      details: {
        message: error.message,
        code: error.code,
        response: error.response?.data
      }
    });
  }
});

// Helper function to get access token
async function getAmadeusToken() {
  try {
    const tokenResponse = await axios.post(
      'https://test.api.amadeus.com/v1/security/oauth2/token',
      new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: process.env.AMADEUS_CLIENT_ID!,
        client_secret: process.env.AMADEUS_CLIENT_SECRET!
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );

    return tokenResponse.data.access_token;
  } catch (error: any) {
    console.error('Token error:', {
      message: error.message,
      response: error.response?.data
    });
    throw error;
  }
}

// 1. Flight Search Endpoint
router.get('/flights/search', async (req, res) => {
  try {
    const {
      origin,
      destination,
      departureDate,
      returnDate,
      adults = '1',
      children = '0',
      infants = '0',
      travelClass = 'ECONOMY',
      nonStop = 'false',
      currencyCode = 'USD',
      maxResults = '5'
    } = req.query;

    if (!origin || !destination || !departureDate) {
      return res.status(400).json({
        error: 'Missing required parameters',
        required: {
          origin: 'Origin location code (e.g., TLV)',
          destination: 'Destination location code (e.g., JFK)',
          departureDate: 'YYYY-MM-DD format'
        },
        optional: {
          returnDate: 'YYYY-MM-DD format for round trips',
          adults: 'Number of adult passengers (default: 1)',
          children: 'Number of child passengers (default: 0)',
          infants: 'Number of infant passengers (default: 0)',
          travelClass: 'ECONOMY, PREMIUM_ECONOMY, BUSINESS, or FIRST',
          nonStop: 'true/false for direct flights only',
          currencyCode: 'ISO currency code (default: USD)',
          maxResults: 'Maximum number of results (default: 5)'
        }
      });
    }

    const token = await getAmadeusToken();

    const searchParams = {
      originLocationCode: origin,
      destinationLocationCode: destination,
      departureDate,
      returnDate,
      adults: parseInt(adults as string),
      children: parseInt(children as string),
      infants: parseInt(infants as string),
      travelClass,
      nonStop: nonStop === 'true',
      currencyCode,
      max: parseInt(maxResults as string)
    };

    console.log('Searching flights with parameters:', searchParams);

    const searchResponse = await axios.get(
      'https://test.api.amadeus.com/v2/shopping/flight-offers',
      {
        params: searchParams,
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    res.json({
      success: true,
      data: searchResponse.data
    });
  } catch (error: any) {
    console.error('Flight search error:', {
      message: error.message,
      response: error.response?.data
    });
    res.status(500).json({
      error: 'Flight search failed',
      details: error.response?.data || error.message
    });
  }
});

// 2. Flight Pricing Endpoint
router.post('/flights/pricing', async (req, res) => {
  try {
    const { flightOffers } = req.body;

    if (!flightOffers || !Array.isArray(flightOffers)) {
      return res.status(400).json({
        error: 'Missing or invalid flight offers',
        required: {
          flightOffers: 'Array of flight offers from search results'
        }
      });
    }

    const token = await getAmadeusToken();

    const pricingResponse = await axios.post(
      'https://test.api.amadeus.com/v1/shopping/flight-offers/pricing',
      {
        data: {
          type: 'flight-offers-pricing',
          flightOffers: flightOffers
        }
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json({
      success: true,
      data: pricingResponse.data
    });
  } catch (error: any) {
    console.error('Pricing error:', {
      message: error.message,
      response: error.response?.data
    });
    res.status(500).json({
      error: 'Pricing failed',
      details: error.response?.data || error.message
    });
  }
});

// 3. Create Flight Order Endpoint
router.post('/flights/order', async (req, res) => {
  try {
    const { flightOffers, travelers, contacts } = req.body;

    if (!flightOffers || !travelers || !contacts) {
      return res.status(400).json({
        error: 'Missing required parameters',
        required: {
          flightOffers: 'Array of flight offers from pricing',
          travelers: 'Array of traveler information',
          contacts: 'Contact information for the booking'
        }
      });
    }

    const token = await getAmadeusToken();

    const orderResponse = await axios.post(
      'https://test.api.amadeus.com/v1/booking/flight-orders',
      {
        data: {
          type: 'flight-order',
          flightOffers: flightOffers,
          travelers: travelers,
          remarks: {
            general: [{
              subType: "GENERAL_MISCELLANEOUS",
              text: "ONLINE BOOKING FROM TRAVEL COMPASS"
            }]
          },
          contacts: contacts
        }
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.json({
      success: true,
      data: orderResponse.data
    });
  } catch (error: any) {
    console.error('Order creation error:', {
      message: error.message,
      response: error.response?.data
    });
    res.status(500).json({
      error: 'Order creation failed',
      details: error.response?.data || error.message
    });
  }
});

// Update the locations/search endpoint
router.get('/locations/search', async (req, res) => {
  try {
    const { keyword } = req.query;
    
    if (!keyword) {
      return res.status(400).json({
        error: 'Missing keyword parameter'
      });
    }

    console.log(`Searching locations with parameters:`, {
      keyword,
      subType: 'CITY,AIRPORT',
      view: 'FULL'
    });
    
    const response = await amadeus.referenceData.locations.get({
      keyword: keyword as string,
      subType: 'CITY,AIRPORT',
      view: 'FULL',
      page: {
        limit: 10,
        offset: 0
      }
    });
    
    console.log('Location search response:', {
      status: response.statusCode,
      resultsCount: response.data?.length,
      keyword,
      firstResult: response.data?.[0]
    });
    
    res.json({
      success: true,
      data: response.data,
      meta: {
        count: response.data?.length,
        keyword
      }
    });
  } catch (error: any) {
    console.error('Location search error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      response: error.response?.data,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'Location search failed',
      details: {
        message: error.message,
        code: error.code,
        response: error.response?.data
      }
    });
  }
});

// Add a new endpoint specifically for airport search
router.get('/airports/search', async (req, res) => {
  try {
    const { keyword } = req.query;
    
    if (!keyword) {
      return res.status(400).json({
        error: 'Missing keyword parameter'
      });
    }

    console.log(`Searching airports with parameters:`, {
      keyword,
      view: 'FULL'
    });
    
    const response = await amadeus.client.get('/v1/reference-data/locations', {
      keyword: keyword,
      'page[limit]': 10,
      'page[offset]': 0,
      subType: 'AIRPORT',
      view: 'FULL'
    });
    
    console.log('Airport search response:', {
      status: response.statusCode,
      resultsCount: response.data?.length,
      keyword,
      firstResult: response.data?.[0]
    });
    
    res.json({
      success: true,
      data: response.data,
      meta: {
        count: response.data?.length,
        keyword
      }
    });
  } catch (error: any) {
    console.error('Airport search error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      response: error.response?.data,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'Airport search failed',
      details: {
        message: error.message,
        code: error.code,
        response: error.response?.data
      }
    });
  }
});

// Simple auth test endpoint
router.get('/auth', async (req, res) => {
  try {
    console.log('Testing Amadeus API connection...');
    
    // Test with a simple API call that requires authentication
    const response = await amadeus.referenceData.locations.get({
      keyword: 'PAR',
      subType: 'CITY'
    });
    
    console.log('Authentication successful:', {
      status: response.statusCode,
      dataLength: response.data?.length
    });
    
    res.json({
      success: true,
      status: response.statusCode,
      data: response.data
    });
  } catch (error: any) {
    console.error('Authentication error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      description: error.description,
      response: error.response?.data
    });
    
    res.status(500).json({
      error: 'Authentication failed',
      details: {
        message: error.message,
        code: error.code,
        response: error.response?.data
      }
    });
  }
});

// Add a new endpoint for direct location search
router.get('/locations/direct', async (req, res) => {
  try {
    const { keyword } = req.query;
    
    if (!keyword) {
      return res.status(400).json({
        error: 'Missing keyword parameter'
      });
    }

    console.log('Making direct API call to Amadeus locations endpoint:', {
      keyword,
      params: {
        subType: 'AIRPORT,CITY',
        keyword,
        'page[limit]': 10,
        view: 'FULL'
      }
    });

    // Make a direct API call using the client
    const response = await amadeus.client.get(
      '/v1/reference-data/locations',
      {
        subType: 'AIRPORT,CITY',
        keyword: keyword,
        'page[limit]': 10,
        view: 'FULL'
      }
    );

    console.log('Direct API response:', {
      status: response.statusCode,
      data: response.data,
      result: response.result
    });

    res.json({
      success: true,
      data: response.data,
      meta: {
        count: response.data?.length,
        keyword
      }
    });
  } catch (error: any) {
    console.error('Direct location search error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      response: error.response?.data,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'Location search failed',
      details: {
        message: error.message,
        code: error.code,
        response: error.response?.data
      }
    });
  }
});

// Add a new endpoint for IATA code search
router.get('/locations/iata/:code', async (req, res) => {
  try {
    const { code } = req.params;
    
    console.log('Searching by IATA code:', {
      code,
      params: {
        subType: 'AIRPORT,CITY',
        'page[limit]': 10,
        view: 'FULL'
      }
    });

    // Try direct IATA code search
    const response = await amadeus.client.get(
      `/v1/reference-data/locations/${code}`,
      {
        subType: 'AIRPORT,CITY',
        view: 'FULL'
      }
    );

    console.log('IATA code search response:', {
      status: response.statusCode,
      data: response.data,
      result: response.result
    });

    res.json({
      success: true,
      data: response.data
    });
  } catch (error: any) {
    console.error('IATA code search error:', {
      name: error.name,
      message: error.message,
      code: error.code,
      response: error.response?.data,
      stack: error.stack
    });
    
    res.status(500).json({
      error: 'IATA code search failed',
      details: {
        message: error.message,
        code: error.code,
        response: error.response?.data
      }
    });
  }
});

export default router; 