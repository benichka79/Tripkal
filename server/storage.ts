import { 
  users, type User, type InsertUser,
  destinations, type Destination, type InsertDestination,
  flights, type Flight, type InsertFlight,
  hotels, type Hotel, type InsertHotel,
  carRentals, type CarRental, type InsertCarRental 
} from "@shared/schema";
import { db } from "./db";
import { eq, and, ilike, or, sql } from "drizzle-orm";

import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { pool } from "./db";

export interface IStorage {
  // Session store
  sessionStore: session.Store;
  
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Destination methods
  getDestinations(): Promise<Destination[]>;
  getDestination(id: number): Promise<Destination | undefined>;
  getDestinationByAirportCode(code: string): Promise<Destination | undefined>;
  searchDestinations(query: string): Promise<Destination[]>;
  createDestination(destination: InsertDestination): Promise<Destination>;
  
  // Flight methods
  getFlights(): Promise<Flight[]>;
  getFlight(id: number): Promise<Flight | undefined>;
  searchFlights(originId: number, destinationId: number, departureDate: Date, returnDate?: Date): Promise<Flight[]>;
  createFlight(flight: InsertFlight): Promise<Flight>;
  
  // Hotel methods
  getHotels(): Promise<Hotel[]>;
  getHotel(id: number): Promise<Hotel | undefined>;
  searchHotels(destinationId: number): Promise<Hotel[]>;
  createHotel(hotel: InsertHotel): Promise<Hotel>;
  
  // Car Rental methods
  getCarRentals(): Promise<CarRental[]>;
  getCarRental(id: number): Promise<CarRental | undefined>;
  searchCarRentals(destinationId: number): Promise<CarRental[]>;
  createCarRental(carRental: InsertCarRental): Promise<CarRental>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private destinations: Map<number, Destination>;
  private flights: Map<number, Flight>;
  private hotels: Map<number, Hotel>;
  private carRentals: Map<number, CarRental>;
  
  private userCurrentId: number;
  private destinationCurrentId: number;
  private flightCurrentId: number;
  private hotelCurrentId: number;
  private carRentalCurrentId: number;
  
  public sessionStore: session.Store;

  constructor() {
    this.users = new Map();
    this.destinations = new Map();
    this.flights = new Map();
    this.hotels = new Map();
    this.carRentals = new Map();
    
    this.userCurrentId = 1;
    this.destinationCurrentId = 1;
    this.flightCurrentId = 1;
    this.hotelCurrentId = 1;
    this.carRentalCurrentId = 1;
    
    // Create in-memory session store
    const MemoryStore = require('memorystore')(session);
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000 // prune expired entries every 24h
    });
    
    // Initialize with some demo data
    this.initializeData();
  }

  private initializeData() {
    // Add some initial destinations
    const destinations = [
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
        imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
      },
      {
        name: "Tokyo",
        country: "Japan",
        countryCode: "JP",
        airportCode: "NRT",
        imageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
      },
      {
        name: "Sydney",
        country: "Australia",
        countryCode: "AU",
        airportCode: "SYD",
        imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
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
      }
    ];
    
    destinations.forEach(dest => this.createDestination(dest));
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const user: User = { 
      ...insertUser, 
      id, 
      isAdmin: insertUser.isAdmin ?? false 
    };
    this.users.set(id, user);
    return user;
  }
  
  // Destination methods
  async getDestinations(): Promise<Destination[]> {
    return Array.from(this.destinations.values());
  }
  
  async getDestination(id: number): Promise<Destination | undefined> {
    return this.destinations.get(id);
  }
  
  async getDestinationByAirportCode(code: string): Promise<Destination | undefined> {
    return Array.from(this.destinations.values()).find(
      (destination) => destination.airportCode === code,
    );
  }
  
  async searchDestinations(query: string): Promise<Destination[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.destinations.values()).filter(
      (destination) => 
        destination.name.toLowerCase().includes(lowerQuery) ||
        destination.country.toLowerCase().includes(lowerQuery) ||
        destination.airportCode.toLowerCase().includes(lowerQuery)
    );
  }
  
  async createDestination(insertDestination: InsertDestination): Promise<Destination> {
    const id = this.destinationCurrentId++;
    const destination: Destination = { 
      ...insertDestination, 
      id,
      imageUrl: insertDestination.imageUrl || null 
    };
    this.destinations.set(id, destination);
    return destination;
  }
  
  // Flight methods
  async getFlights(): Promise<Flight[]> {
    return Array.from(this.flights.values());
  }
  
  async getFlight(id: number): Promise<Flight | undefined> {
    return this.flights.get(id);
  }
  
  async searchFlights(
    originId: number, 
    destinationId: number, 
    departureDate: Date, 
    returnDate?: Date
  ): Promise<Flight[]> {
    const departureDateString = departureDate.toISOString().split('T')[0];
    
    return Array.from(this.flights.values()).filter(
      (flight) => 
        flight.originId === originId &&
        flight.destinationId === destinationId &&
        flight.departureDate === departureDateString &&
        (returnDate ? 
          flight.returnDate === returnDate.toISOString().split('T')[0] : 
          true)
    );
  }
  
  async createFlight(insertFlight: InsertFlight): Promise<Flight> {
    const id = this.flightCurrentId++;
    const flight: Flight = { 
      ...insertFlight, 
      id,
      returnDate: insertFlight.returnDate || null,
      stopCount: insertFlight.stopCount || 0,
      isDirect: insertFlight.isDirect || false
    };
    this.flights.set(id, flight);
    return flight;
  }
  
  // Hotel methods
  async getHotels(): Promise<Hotel[]> {
    return Array.from(this.hotels.values());
  }
  
  async getHotel(id: number): Promise<Hotel | undefined> {
    return this.hotels.get(id);
  }
  
  async searchHotels(destinationId: number): Promise<Hotel[]> {
    return Array.from(this.hotels.values()).filter(
      (hotel) => hotel.destinationId === destinationId
    );
  }
  
  async createHotel(insertHotel: InsertHotel): Promise<Hotel> {
    const id = this.hotelCurrentId++;
    const hotel: Hotel = { 
      ...insertHotel, 
      id,
      imageUrl: insertHotel.imageUrl || null 
    };
    this.hotels.set(id, hotel);
    return hotel;
  }
  
  // Car Rental methods
  async getCarRentals(): Promise<CarRental[]> {
    return Array.from(this.carRentals.values());
  }
  
  async getCarRental(id: number): Promise<CarRental | undefined> {
    return this.carRentals.get(id);
  }
  
  async searchCarRentals(destinationId: number): Promise<CarRental[]> {
    return Array.from(this.carRentals.values()).filter(
      (carRental) => carRental.destinationId === destinationId
    );
  }
  
  async createCarRental(insertCarRental: InsertCarRental): Promise<CarRental> {
    const id = this.carRentalCurrentId++;
    const carRental: CarRental = { 
      ...insertCarRental, 
      id,
      imageUrl: insertCarRental.imageUrl || null 
    };
    this.carRentals.set(id, carRental);
    return carRental;
  }
}

export class DatabaseStorage implements IStorage {
  public sessionStore: session.Store;
  
  constructor() {
    // Create PostgreSQL session store
    const PgSessionStore = connectPgSimple(session);
    this.sessionStore = new PgSessionStore({
      pool,
      tableName: 'session',
      createTableIfMissing: true,
    });
  }
  
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Ensure isAdmin is provided with a default if missing
    const userData = {
      ...insertUser,
      isAdmin: insertUser.isAdmin ?? false
    };
    
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }
  
  // Destination methods
  async getDestinations(): Promise<Destination[]> {
    return await db.select().from(destinations);
  }
  
  async getDestination(id: number): Promise<Destination | undefined> {
    const [destination] = await db.select().from(destinations).where(eq(destinations.id, id));
    return destination || undefined;
  }
  
  async getDestinationByAirportCode(code: string): Promise<Destination | undefined> {
    const [destination] = await db.select().from(destinations).where(eq(destinations.airportCode, code));
    return destination || undefined;
  }
  
  async searchDestinations(query: string): Promise<Destination[]> {
    return await db.select().from(destinations).where(
      or(
        ilike(destinations.name, `%${query}%`),
        ilike(destinations.country, `%${query}%`),
        ilike(destinations.airportCode, `%${query}%`)
      )
    );
  }
  
  async createDestination(insertDestination: InsertDestination): Promise<Destination> {
    const [destination] = await db
      .insert(destinations)
      .values(insertDestination)
      .returning();
    return destination;
  }
  
  // Flight methods
  async getFlights(): Promise<Flight[]> {
    return await db.select().from(flights);
  }
  
  async getFlight(id: number): Promise<Flight | undefined> {
    const [flight] = await db.select().from(flights).where(eq(flights.id, id));
    return flight || undefined;
  }
  
  async searchFlights(
    originId: number, 
    destinationId: number, 
    departureDate: Date, 
    returnDate?: Date
  ): Promise<Flight[]> {
    // Create a SQL condition for matching the departure date (just the date part, not time)
    const departureDateStr = departureDate.toISOString().split('T')[0];
    
    let conditions = and(
      eq(flights.originId, originId),
      eq(flights.destinationId, destinationId),
      sql`DATE(${flights.departureDate}) = ${departureDateStr}`
    );
    
    // Add return date condition if provided
    if (returnDate) {
      const returnDateStr = returnDate.toISOString().split('T')[0];
      conditions = and(
        conditions,
        sql`DATE(${flights.returnDate}) = ${returnDateStr}`
      );
    }
    
    return await db.select().from(flights).where(conditions);
  }
  
  async createFlight(insertFlight: InsertFlight): Promise<Flight> {
    const [flight] = await db
      .insert(flights)
      .values(insertFlight)
      .returning();
    return flight;
  }
  
  // Hotel methods
  async getHotels(): Promise<Hotel[]> {
    return await db.select().from(hotels);
  }
  
  async getHotel(id: number): Promise<Hotel | undefined> {
    const [hotel] = await db.select().from(hotels).where(eq(hotels.id, id));
    return hotel || undefined;
  }
  
  async searchHotels(destinationId: number): Promise<Hotel[]> {
    return await db.select().from(hotels).where(eq(hotels.destinationId, destinationId));
  }
  
  async createHotel(insertHotel: InsertHotel): Promise<Hotel> {
    const [hotel] = await db
      .insert(hotels)
      .values(insertHotel)
      .returning();
    return hotel;
  }
  
  // Car Rental methods
  async getCarRentals(): Promise<CarRental[]> {
    return await db.select().from(carRentals);
  }
  
  async getCarRental(id: number): Promise<CarRental | undefined> {
    const [carRental] = await db.select().from(carRentals).where(eq(carRentals.id, id));
    return carRental || undefined;
  }
  
  async searchCarRentals(destinationId: number): Promise<CarRental[]> {
    return await db.select().from(carRentals).where(eq(carRentals.destinationId, destinationId));
  }
  
  async createCarRental(insertCarRental: InsertCarRental): Promise<CarRental> {
    const [carRental] = await db
      .insert(carRentals)
      .values(insertCarRental)
      .returning();
    return carRental;
  }
}

// Initialize with database storage
export const storage = new DatabaseStorage();

// Seed initial data if needed
async function seedInitialData() {
  const destinationsCount = await db.select({ count: sql`count(*)` }).from(destinations);
  
  if (destinationsCount[0].count === 0) {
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
      }
    ];
    
    for (const dest of initialDestinations) {
      await storage.createDestination(dest);
    }
  }
}

// Run the seed function (this will execute when the module is imported)
seedInitialData().catch(console.error);
