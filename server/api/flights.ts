import { Router } from 'express';
import * as amadeusService from '../services/amadeus';

const router = Router();

/**
 * Search for flights
 * GET /api/flights/amadeus/search
 */
router.get('/amadeus/search', async (req, res) => {
  try {
    const {
      originLocationCode,
      destinationLocationCode,
      departureDate,
      returnDate,
      adults = 1,
      children,
      infants,
      travelClass,
      nonStop,
      currencyCode,
      max = 50,
    } = req.query;

    // Validate required parameters
    if (!originLocationCode || !destinationLocationCode || !departureDate) {
      return res.status(400).json({
        error: 'Missing required parameters: originLocationCode, destinationLocationCode, departureDate'
      });
    }

    // Convert parameters to proper types
    const params: amadeusService.FlightSearchParams = {
      originLocationCode: originLocationCode as string,
      destinationLocationCode: destinationLocationCode as string,
      departureDate: departureDate as string,
      adults: Number(adults),
      max: Number(max),
    };

    // Add optional parameters if provided
    if (returnDate) params.returnDate = returnDate as string;
    if (children) params.children = Number(children);
    if (infants) params.infants = Number(infants);
    if (travelClass) params.travelClass = travelClass as any;
    if (nonStop === 'true') params.nonStop = true;
    if (currencyCode) params.currencyCode = currencyCode as string;

    const flightOffers = await amadeusService.searchFlights(params);
    res.json(flightOffers);
  } catch (error: any) {
    console.error('Error searching flights:', error);
    
    const statusCode = error.response?.status || 500;
    const errorMessage = error.response?.data?.errors?.[0]?.detail || error.message || 'An error occurred while searching for flights';
    
    res.status(statusCode).json({ error: errorMessage });
  }
});

/**
 * Search for airports
 * GET /api/flights/amadeus/airports
 */
router.get('/amadeus/airports', async (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword || typeof keyword !== 'string' || keyword.length < 2) {
      return res.status(400).json({
        error: 'Missing or invalid keyword parameter. Must be at least 2 characters.'
      });
    }

    const airports = await amadeusService.searchAirports(keyword);
    res.json(airports);
  } catch (error: any) {
    console.error('Error searching airports:', error);
    
    const statusCode = error.response?.status || 500;
    const errorMessage = error.response?.data?.errors?.[0]?.detail || error.message || 'An error occurred while searching for airports';
    
    res.status(statusCode).json({ error: errorMessage });
  }
});

export default router;