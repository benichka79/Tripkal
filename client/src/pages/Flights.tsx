import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import SearchForm from '@/components/SearchForm';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Plane,
  Clock,
  ArrowRight,
  Luggage
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const Flights: React.FC = () => {
  const [searchParams] = useLocation();
  const isSearching = searchParams.includes('search=true');
  
  const { data: destinations, isLoading: isDestinationsLoading } = useQuery({
    queryKey: ['/api/destinations'],
  });

  // The flight data would normally be fetched from the API
  // This is just a placeholder for the UI
  const flights = [
    {
      id: 1,
      airline: 'El Al',
      origin: 'Tel Aviv (TLV)',
      destination: 'New York (JFK)',
      departureTime: '08:15',
      arrivalTime: '13:45',
      duration: '11h 30m',
      price: 699,
      direct: true,
    },
    {
      id: 2,
      airline: 'Turkish Airlines',
      origin: 'Tel Aviv (TLV)',
      destination: 'New York (JFK)',
      departureTime: '10:30',
      arrivalTime: '17:15',
      duration: '12h 45m',
      price: 645,
      direct: false,
    },
    {
      id: 3,
      airline: 'United Airlines',
      origin: 'Tel Aviv (TLV)',
      destination: 'New York (JFK)',
      departureTime: '14:20',
      arrivalTime: '20:05',
      duration: '11h 45m',
      price: 720,
      direct: true,
    }
  ];

  const isLoading = false; // This would normally be set based on API call status

  return (
    <div>
      <Header />
      
      {/* Search Section */}
      <section className="bg-[#002A3A] text-white pt-4 pb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Search for flights</h1>
          
          {/* Search Form */}
          <SearchForm type="flights" />
        </div>
      </section>
      
      {/* Results Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {isSearching && (
            <>
              <h2 className="text-xl font-bold mb-4">Flight results</h2>
              
              {isLoading ? (
                // Loading state
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i} className="w-full">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row justify-between">
                          <div className="space-y-4 md:w-2/3">
                            <Skeleton className="h-8 w-32" />
                            <div className="flex space-x-4">
                              <Skeleton className="h-6 w-20" />
                              <Skeleton className="h-6 w-20" />
                            </div>
                            <Skeleton className="h-6 w-40" />
                          </div>
                          <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end space-y-2">
                            <Skeleton className="h-8 w-24" />
                            <Skeleton className="h-10 w-32" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                // Results
                <div className="space-y-4">
                  {flights.map((flight) => (
                    <Card key={flight.id} className="w-full hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row justify-between">
                          <div className="space-y-4 md:w-2/3">
                            <div className="flex items-center space-x-2">
                              <Plane className="text-[#0770E3]" />
                              <h3 className="font-medium">{flight.airline}</h3>
                              {flight.direct ? (
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Direct</span>
                              ) : (
                                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">1 Stop</span>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div>
                                <p className="font-semibold">{flight.departureTime}</p>
                                <p className="text-sm text-gray-500">{flight.origin}</p>
                              </div>
                              <div className="flex flex-col items-center">
                                <div className="w-20 h-px bg-gray-300 my-1"></div>
                                <span className="text-xs text-gray-500">{flight.duration}</span>
                              </div>
                              <div>
                                <p className="font-semibold">{flight.arrivalTime}</p>
                                <p className="text-sm text-gray-500">{flight.destination}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                              <Clock className="h-4 w-4" />
                              <span>{flight.duration}</span>
                              <Luggage className="h-4 w-4 ml-2" />
                              <span>Carry-on included</span>
                            </div>
                          </div>
                          
                          <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end space-y-2">
                            <p className="text-2xl font-bold text-[#0770E3]">${flight.price}</p>
                            <Button className="bg-[#0770E3] hover:bg-blue-700">
                              Select <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}
          
          {!isSearching && (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-4">Find your next flight</h2>
              <p className="text-gray-600 mb-8">Search for flights using the form above</p>
              <img 
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=400&q=80" 
                alt="Airplane wing view" 
                className="rounded-lg mx-auto max-w-2xl w-full"
              />
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Flights;
