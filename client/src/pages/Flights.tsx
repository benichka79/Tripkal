import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FlightSearchForm from '@/components/FlightSearchForm';
import { ArrowRight } from 'lucide-react';

const Flights: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-[#002A3A] text-white pt-16 pb-20 px-4">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Search for flights to anywhere in the world
              </h1>
              <p className="text-lg opacity-90">
                Compare prices on millions of flights to find the best deals
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <FlightSearchForm />
            </div>
          </div>
        </section>
        
        {/* Popular Destinations */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Popular destinations</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {POPULAR_DESTINATIONS.map((destination, index) => (
                <div 
                  key={index}
                  className="relative rounded-lg overflow-hidden group h-64 shadow-md"
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${destination.imageUrl})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <h3 className="text-xl font-semibold mb-1">{destination.city}</h3>
                    <div className="flex items-center text-sm">
                      <span>{destination.from}</span>
                      <ArrowRight className="h-3 w-3 mx-1" />
                      <span>{destination.to}</span>
                    </div>
                    <div className="mt-2">
                      <span className="text-sm opacity-90">From</span>
                      <span className="text-lg font-bold ml-1">{destination.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Travel Tips */}
        <section className="py-16 px-4 bg-blue-50">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Travel smarter with Tripkal</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-3">Be flexible with dates</h3>
                <p className="text-gray-600">
                  Prices can vary significantly depending on the day of the week and season. 
                  Use our flexible dates option to find the best deals.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-3">Set price alerts</h3>
                <p className="text-gray-600">
                  Create alerts for your favorite routes and get notified when prices drop, 
                  ensuring you never miss a great deal.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-3">Compare carbon emissions</h3>
                <p className="text-gray-600">
                  Make environmentally conscious travel choices by comparing the carbon 
                  footprint of different flight options.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

// Sample data for popular destinations
const POPULAR_DESTINATIONS = [
  {
    city: 'New York',
    from: 'LHR',
    to: 'JFK',
    price: '$420',
    imageUrl: 'https://images.unsplash.com/photo-1496588152823-86ff7695e68f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
  },
  {
    city: 'London',
    from: 'JFK',
    to: 'LHR',
    price: '$390',
    imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
  },
  {
    city: 'Tokyo',
    from: 'LAX',
    to: 'HND',
    price: '$870',
    imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
  },
  {
    city: 'Paris',
    from: 'JFK',
    to: 'CDG',
    price: '$430',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1173&q=80'
  },
  {
    city: 'Barcelona',
    from: 'LHR',
    to: 'BCN',
    price: '$110',
    imageUrl: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
  },
  {
    city: 'Dubai',
    from: 'LHR',
    to: 'DXB',
    price: '$340',
    imageUrl: 'https://images.unsplash.com/photo-1546412414-e1885259563a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80'
  }
];

export default Flights;
