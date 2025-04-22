import { pgTable, text, serial, integer, boolean, jsonb, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull(),
  password: text("password").notNull(),
  isAdmin: boolean("is_admin").notNull().default(false),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
  isAdmin: true,
});

export const destinations = pgTable("destinations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  country: text("country").notNull(),
  countryCode: text("country_code").notNull(),
  airportCode: text("airport_code").notNull(),
  imageUrl: text("image_url"),
});

export const insertDestinationSchema = createInsertSchema(destinations).pick({
  name: true,
  country: true,
  countryCode: true,
  airportCode: true,
  imageUrl: true,
});

export const flights = pgTable("flights", {
  id: serial("id").primaryKey(),
  originId: integer("origin_id").notNull(),
  destinationId: integer("destination_id").notNull(),
  airline: text("airline").notNull(),
  price: integer("price").notNull(),
  departureDate: date("departure_date").notNull(),
  returnDate: date("return_date"),
  duration: integer("duration").notNull(), // in minutes
  stopCount: integer("stop_count").notNull().default(0),
  isDirect: boolean("is_direct").notNull().default(true),
});

export const insertFlightSchema = createInsertSchema(flights).pick({
  originId: true,
  destinationId: true,
  airline: true,
  price: true,
  departureDate: true,
  returnDate: true,
  duration: true,
  stopCount: true,
  isDirect: true,
});

export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  destinationId: integer("destination_id").notNull(),
  name: text("name").notNull(),
  stars: integer("stars").notNull(),
  pricePerNight: integer("price_per_night").notNull(),
  imageUrl: text("image_url"),
  amenities: jsonb("amenities").notNull(),
});

export const insertHotelSchema = createInsertSchema(hotels).pick({
  destinationId: true,
  name: true,
  stars: true,
  pricePerNight: true,
  imageUrl: true,
  amenities: true,
});

export const carRentals = pgTable("car_rentals", {
  id: serial("id").primaryKey(),
  destinationId: integer("destination_id").notNull(),
  company: text("company").notNull(),
  carType: text("car_type").notNull(),
  pricePerDay: integer("price_per_day").notNull(),
  imageUrl: text("image_url"),
  features: jsonb("features").notNull(),
  pickupLocation: text("pickup_location").notNull(),
});

export const insertCarRentalSchema = createInsertSchema(carRentals).pick({
  destinationId: true,
  company: true,
  carType: true,
  pricePerDay: true,
  imageUrl: true,
  features: true,
  pickupLocation: true,
});

// Export types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertDestination = z.infer<typeof insertDestinationSchema>;
export type Destination = typeof destinations.$inferSelect;

export type InsertFlight = z.infer<typeof insertFlightSchema>;
export type Flight = typeof flights.$inferSelect;

export type InsertHotel = z.infer<typeof insertHotelSchema>;
export type Hotel = typeof hotels.$inferSelect;

export type InsertCarRental = z.infer<typeof insertCarRentalSchema>;
export type CarRental = typeof carRentals.$inferSelect;
