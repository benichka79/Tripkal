import React from 'react';
import { Link } from 'wouter';
import { internationalSites, popularHotels, popularCarRentals, airportCarRentals } from '@/lib/mockData';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <h3 className="text-lg font-semibold mb-6">Our international sites</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10">
          {internationalSites.map((site, index) => (
            <a 
              key={index}
              href="#" 
              className="flex items-center text-sm text-gray-600 hover:text-[#0770E3]"
            >
              <img
                src={site.flagUrl}
                alt={`${site.countryCode} flag`}
                className="w-5 h-5 mr-2 rounded-sm"
              />
              {site.name}
            </a>
          ))}
        </div>
        
        <h3 className="text-lg font-semibold mb-6">Start planning your adventure</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div>
            <h4 className="font-medium mb-3">Popular Hotel Destinations</h4>
            <ul className="space-y-2">
              {popularHotels.map((hotel, index) => (
                <li key={index}>
                  <a href={hotel.url} className="text-sm text-blue-600 hover:underline">{hotel.name}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-3">Popular Car Rental Locations</h4>
            <ul className="space-y-2">
              {popularCarRentals.map((carRental, index) => (
                <li key={index}>
                  <a href={carRental.url} className="text-sm text-blue-600 hover:underline">{carRental.name}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-3">Airport Car Rentals</h4>
            <ul className="space-y-2">
              {airportCarRentals.map((airportCarRental, index) => (
                <li key={index}>
                  <a href={airportCarRental.url} className="text-sm text-blue-600 hover:underline">{airportCarRental.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="text-sm text-gray-500 border-t border-gray-300 pt-6">
          <p>© 2023 Skyscanner Ltd</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
