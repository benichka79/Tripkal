import { Destination, Flight, Hotel, CarRental, InternationalSite } from "./types";

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Tel Aviv",
    country: "Israel",
    countryCode: "IL",
    airportCode: "TLV",
    imageUrl: "https://images.unsplash.com/photo-1544971587-b842c27f8e1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
  },
  {
    id: 2,
    name: "New York",
    country: "United States",
    countryCode: "US",
    airportCode: "JFK",
    imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
  },
  {
    id: 3,
    name: "London",
    country: "United Kingdom",
    countryCode: "GB",
    airportCode: "LHR",
    imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
  },
  {
    id: 4,
    name: "Paris",
    country: "France",
    countryCode: "FR",
    airportCode: "CDG",
    imageUrl: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
  },
  {
    id: 5,
    name: "Bangkok",
    country: "Thailand",
    countryCode: "TH",
    airportCode: "BKK",
    imageUrl: "https://images.unsplash.com/photo-1508009603885-50cf7c8dd861?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
  },
  {
    id: 6,
    name: "Tokyo",
    country: "Japan",
    countryCode: "JP",
    airportCode: "HND",
    imageUrl: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80"
  }
];

export const hotels: Hotel[] = [
  {
    id: 1,
    destinationId: 1,
    name: "Royal Beach Tel Aviv",
    stars: 5,
    pricePerNight: 250,
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80",
    amenities: ["Wi-Fi", "Pool", "Spa", "Gym", "Restaurant"]
  },
  {
    id: 2,
    destinationId: 2,
    name: "The Plaza Hotel",
    stars: 5,
    pricePerNight: 599,
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80",
    amenities: ["Wi-Fi", "Pool", "Spa", "Gym", "Restaurant", "Room Service"]
  },
  {
    id: 3,
    destinationId: 3,
    name: "The Savoy",
    stars: 5,
    pricePerNight: 450,
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80",
    amenities: ["Wi-Fi", "Pool", "Spa", "Gym", "Restaurant", "Room Service"]
  },
  {
    id: 4,
    destinationId: 4,
    name: "Hôtel Le Royal Monceau",
    stars: 5,
    pricePerNight: 650,
    imageUrl: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80",
    amenities: ["Wi-Fi", "Pool", "Spa", "Gym", "Restaurant", "Room Service"]
  }
];

export const carRentals: CarRental[] = [
  {
    id: 1,
    destinationId: 1,
    company: "Hertz",
    carType: "Compact",
    pricePerDay: 45,
    imageUrl: "https://images.unsplash.com/photo-1597404294360-feeeda04612e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80",
    features: ["Air Conditioning", "Automatic", "Bluetooth", "GPS"],
    pickupLocation: "Tel Aviv Ben Gurion Airport"
  },
  {
    id: 2,
    destinationId: 2,
    company: "Avis",
    carType: "SUV",
    pricePerDay: 85,
    imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80",
    features: ["Air Conditioning", "Automatic", "Bluetooth", "GPS", "Leather Seats"],
    pickupLocation: "JFK International Airport"
  },
  {
    id: 3,
    destinationId: 3,
    company: "Europcar",
    carType: "Economy",
    pricePerDay: 35,
    imageUrl: "https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&h=675&q=80",
    features: ["Air Conditioning", "Manual", "GPS"],
    pickupLocation: "Heathrow Airport"
  }
];

export const internationalSites: InternationalSite[] = [
  {
    countryCode: "GB",
    flagUrl: "https://js.skyscnr.com/images/country/flag/header/gb.png",
    name: "(GB) Cheap flights"
  },
  {
    countryCode: "AU",
    flagUrl: "https://js.skyscnr.com/images/country/flag/header/au.png",
    name: "(AU) Australia - Cheap flights"
  },
  {
    countryCode: "AT",
    flagUrl: "https://js.skyscnr.com/images/country/flag/header/at.png",
    name: "(AT) Österreich - Flüge"
  },
  {
    countryCode: "JP",
    flagUrl: "https://js.skyscnr.com/images/country/flag/header/jp.png",
    name: "(JP) 日本 - 航空券"
  },
  {
    countryCode: "US",
    flagUrl: "https://js.skyscnr.com/images/country/flag/header/us.png",
    name: "(US) USA - flights"
  }
];

export const popularHotels = [
  { name: "Hotels in Budapest", url: "#" },
  { name: "Cheap hotels in Bangkok", url: "#" },
  { name: "Hotel deals in Heraklion", url: "#" },
  { name: "Cheap hotel deals in Vienna", url: "#" },
  { name: "Hotels in Naples", url: "#" }
];

export const popularCarRentals = [
  { name: "Paris car rental", url: "#" },
  { name: "Cheap car rental in Los Angeles", url: "#" },
  { name: "Cheap car rental in Rome", url: "#" },
  { name: "Car rental in Athens", url: "#" },
  { name: "Tokyo car rental", url: "#" }
];

export const airportCarRentals = [
  { name: "Cheap car rental at Phuket Airport", url: "#" },
  { name: "Cheap car rental at Sofia Airport", url: "#" },
  { name: "Miami International Airport car rental", url: "#" },
  { name: "Crete Heraklion Airport car rental", url: "#" },
  { name: "Istanbul Sabiha Airport car rental", url: "#" }
];
