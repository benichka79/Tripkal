import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDestinationSchema, insertFlightSchema, insertHotelSchema, insertCarRentalSchema } from "@shared/schema";
import { z } from "zod";
import flightsRouter from "./api/flights";
import { setupAuth } from "./auth";
import { Router } from 'express';
import testRouter from './api/test';
import amadeusRouter from './api/amadeus';

const router = Router();

router.use('/api/test', testRouter);
router.use('/api/flights', flightsRouter);

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up authentication routes
  setupAuth(app);
  
  // Create HTTP server
  const httpServer = createServer(app);

  // API routes
  router.use('/api/flights/amadeus', flightsRouter);
  app.use('/api/amadeus', amadeusRouter);
  
  // Destinations
  app.get("/api/destinations", async (req, res) => {
    try {
      const destinations = await storage.getDestinations();
      res.json(destinations);
    } catch (error) {
      res.status(500).json({ message: "Failed to get destinations" });
    }
  });
  
  app.get("/api/destinations/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const destination = await storage.getDestination(id);
      
      if (!destination) {
        return res.status(404).json({ message: "Destination not found" });
      }
      
      res.json(destination);
    } catch (error) {
      res.status(500).json({ message: "Failed to get destination" });
    }
  });
  
  app.get("/api/destinations/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }
      
      const destinations = await storage.searchDestinations(query);
      res.json(destinations);
    } catch (error) {
      res.status(500).json({ message: "Failed to search destinations" });
    }
  });
  
  app.post("/api/destinations", async (req, res) => {
    try {
      const parsedBody = insertDestinationSchema.safeParse(req.body);
      
      if (!parsedBody.success) {
        return res.status(400).json({ message: "Invalid destination data" });
      }
      
      const destination = await storage.createDestination(parsedBody.data);
      res.status(201).json(destination);
    } catch (error) {
      res.status(500).json({ message: "Failed to create destination" });
    }
  });
  
  // Flights
  app.get("/api/flights", async (req, res) => {
    try {
      const flights = await storage.getFlights();
      res.json(flights);
    } catch (error) {
      res.status(500).json({ message: "Failed to get flights" });
    }
  });
  
  app.get("/api/flights/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const flight = await storage.getFlight(id);
      
      if (!flight) {
        return res.status(404).json({ message: "Flight not found" });
      }
      
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to get flight" });
    }
  });
  
  app.get("/api/flights/search", async (req, res) => {
    try {
      const searchSchema = z.object({
        originId: z.string().transform(id => parseInt(id)),
        destinationId: z.string().transform(id => parseInt(id)),
        departureDate: z.string().transform(date => new Date(date)),
        returnDate: z.string().optional().transform(date => date ? new Date(date) : undefined),
      });
      
      const parsedQuery = searchSchema.safeParse(req.query);
      
      if (!parsedQuery.success) {
        return res.status(400).json({ message: "Invalid search parameters" });
      }
      
      const { originId, destinationId, departureDate, returnDate } = parsedQuery.data;
      const flights = await storage.searchFlights(originId, destinationId, departureDate, returnDate);
      res.json(flights);
    } catch (error) {
      res.status(500).json({ message: "Failed to search flights" });
    }
  });
  
  app.post("/api/flights", async (req, res) => {
    try {
      const parsedBody = insertFlightSchema.safeParse(req.body);
      
      if (!parsedBody.success) {
        return res.status(400).json({ message: "Invalid flight data" });
      }
      
      const flight = await storage.createFlight(parsedBody.data);
      res.status(201).json(flight);
    } catch (error) {
      res.status(500).json({ message: "Failed to create flight" });
    }
  });
  
  // Hotels
  app.get("/api/hotels", async (req, res) => {
    try {
      const hotels = await storage.getHotels();
      res.json(hotels);
    } catch (error) {
      res.status(500).json({ message: "Failed to get hotels" });
    }
  });
  
  app.get("/api/hotels/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const hotel = await storage.getHotel(id);
      
      if (!hotel) {
        return res.status(404).json({ message: "Hotel not found" });
      }
      
      res.json(hotel);
    } catch (error) {
      res.status(500).json({ message: "Failed to get hotel" });
    }
  });
  
  app.get("/api/hotels/search/:destinationId", async (req, res) => {
    try {
      const destinationId = parseInt(req.params.destinationId);
      const hotels = await storage.searchHotels(destinationId);
      res.json(hotels);
    } catch (error) {
      res.status(500).json({ message: "Failed to search hotels" });
    }
  });
  
  app.post("/api/hotels", async (req, res) => {
    try {
      const parsedBody = insertHotelSchema.safeParse(req.body);
      
      if (!parsedBody.success) {
        return res.status(400).json({ message: "Invalid hotel data" });
      }
      
      const hotel = await storage.createHotel(parsedBody.data);
      res.status(201).json(hotel);
    } catch (error) {
      res.status(500).json({ message: "Failed to create hotel" });
    }
  });
  
  // Car Rentals
  app.get("/api/car-rentals", async (req, res) => {
    try {
      const carRentals = await storage.getCarRentals();
      res.json(carRentals);
    } catch (error) {
      res.status(500).json({ message: "Failed to get car rentals" });
    }
  });
  
  app.get("/api/car-rentals/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const carRental = await storage.getCarRental(id);
      
      if (!carRental) {
        return res.status(404).json({ message: "Car rental not found" });
      }
      
      res.json(carRental);
    } catch (error) {
      res.status(500).json({ message: "Failed to get car rental" });
    }
  });
  
  app.get("/api/car-rentals/search/:destinationId", async (req, res) => {
    try {
      const destinationId = parseInt(req.params.destinationId);
      const carRentals = await storage.searchCarRentals(destinationId);
      res.json(carRentals);
    } catch (error) {
      res.status(500).json({ message: "Failed to search car rentals" });
    }
  });
  
  app.post("/api/car-rentals", async (req, res) => {
    try {
      const parsedBody = insertCarRentalSchema.safeParse(req.body);
      
      if (!parsedBody.success) {
        return res.status(400).json({ message: "Invalid car rental data" });
      }
      
      const carRental = await storage.createCarRental(parsedBody.data);
      res.status(201).json(carRental);
    } catch (error) {
      res.status(500).json({ message: "Failed to create car rental" });
    }
  });
  
  // Development endpoint to seed data
  app.post('/api/seed/destinations', async (req, res) => {
    try {
      // Add initial destinations
      const initialDestinations = [
        {
          name: "Tel Aviv",
          country: "Israel",
          countryCode: "IL",
          airportCode: "TLV",
          imageUrl: "https://images.unsplash.com/photo-1544971587-b842c27f8e1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "New York",
          country: "United States",
          countryCode: "US",
          airportCode: "JFK",
          imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "London",
          country: "United Kingdom",
          countryCode: "GB",
          airportCode: "LHR",
          imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "Paris",
          country: "France",
          countryCode: "FR",
          airportCode: "CDG",
          imageUrl: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "Bangkok",
          country: "Thailand",
          countryCode: "TH",
          airportCode: "BKK",
          imageUrl: "https://images.unsplash.com/photo-1508009603885-50cf7c8dd861?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "Tokyo",
          country: "Japan",
          countryCode: "JP",
          airportCode: "HND",
          imageUrl: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "Singapore",
          country: "Singapore",
          countryCode: "SG",
          airportCode: "SIN",
          imageUrl: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "Los Angeles",
          country: "United States",
          countryCode: "US",
          airportCode: "LAX",
          imageUrl: "https://images.unsplash.com/photo-1515896769750-31548aa180ed?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "San Francisco",
          country: "United States",
          countryCode: "US",
          airportCode: "SFO",
          imageUrl: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        },
        {
          name: "Chicago",
          country: "United States",
          countryCode: "US",
          airportCode: "ORD",
          imageUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
        }
      ];
      
      let seededCount = 0;
      for (const dest of initialDestinations) {
        await storage.createDestination(dest);
        seededCount++;
      }
      
      res.json({ success: true, message: `Seeded ${seededCount} destinations` });
    } catch (error) {
      console.error('Error seeding data:', error);
      res.status(500).json({ error: 'Internal server error during seeding' });
    }
  });

  return httpServer;
}

export default router;
