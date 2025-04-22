import React from 'react';
import { Link } from 'wouter';

const InfoSection: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8">Booking flights with Skyscanner</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* First Column */}
          <div>
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-3">How does Skyscanner work?</h3>
              <p className="text-gray-600">
                We're a flight, car rental and hotel search engine. We scan all the top airlines and travel providers across the net, 
                so you can compare flight fares and other travel costs in one place. Once you've found the best flight, car rental 
                or hotel, you book directly with the provider.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">How can I find the cheapest flight using Skyscanner?</h3>
              <p className="text-gray-600 mb-4">
                Finding flights is easy here – over 100 million savvy travelers come to us each month to find cheap flight tickets, 
                hotels and car rentals. Here are a few simple tips on how to get the most out of your flight search.
              </p>
              
              <div className="mb-4">
                <p className="font-medium text-gray-800 mb-1">Save money and time.</p>
                <p className="text-gray-600">
                  Whether it's the fastest flight or the smartest stay, you can pick your preferred flight 
                  provider or hotel based on real traveler ratings, and book instantly.
                </p>
              </div>
              
              <div className="mb-4">
                <p className="font-medium text-gray-800 mb-1">Search Everywhere. Go anywhere.</p>
                <p className="text-gray-600">
                  Want to go on a trip but don't mind where? Or perhaps you want to discover somewhere new. 
                  Search "Everywhere" for the best cheap flights anywhere on any given day.
                </p>
              </div>
              
              <div>
                <p className="font-medium text-gray-800 mb-1">Find the cheapest time to fly.</p>
                <p className="text-gray-600">
                  If you have a destination in mind and want to find the cheapest flight, choose "Cheapest month" 
                  when you search. Then find flights on the cheapest day.
                </p>
              </div>
            </div>
          </div>
          
          {/* Second Column */}
          <div>
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-3">Where should I book a flight to right now?</h3>
              <p className="text-gray-600">
                If you're looking for inspiration for your next trip, search Everywhere to find a cheap 
                flight ticket anywhere.
              </p>
            </div>
            
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-3">Do I book my flight with Skyscanner?</h3>
              <p className="text-gray-600">
                We're a search engine, so after you've found the best flight ticket you'll book directly 
                with the airline or travel provider on their site. This will give you the opportunity to add 
                any loyalty information you would like and to select your preferred flight options, such as seating.
              </p>
            </div>
            
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-3">What happens after I've booked my flight?</h3>
              <p className="text-gray-600">
                Your flight booking confirmation email and all the other info you'll need will come from the 
                airline or provider you booked with. If you have any follow-up questions about your booking, 
                or want to change or cancel your flight, you'll need to get in touch with them.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">Can I book a flexible flight ticket?</h3>
              <p className="text-gray-600">
                We understand how important it is to have flexible vacation plans. Sometimes, you can pay an extra 
                fee for an amendable airline ticket, so look out for this option as you book. You can also look for 
                hotels and car rental options with free cancellation, so you can book now and amend or even cancel 
                later if you need to.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
