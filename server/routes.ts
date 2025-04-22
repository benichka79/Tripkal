import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDestinationSchema, insertFlightSchema, insertHotelSchema, insertCarRentalSchema } from "@shared/schema";
import { z } from "zod";
import flightsRouter from "./api/flights";
import { setupAuth } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up authentication routes
  setupAuth(app);
  
  // Create HTTP server
  const httpServer = createServer(app);

  // API routes
  app.use("/api/flights/amadeus", flightsRouter);
  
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

  return httpServer;
}
