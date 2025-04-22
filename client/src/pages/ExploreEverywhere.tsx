import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Plane, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { destinations } from '@/lib/mockData';

const ExploreEverywhere: React.FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['/api/destinations'],
  });

  return (
    <div>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-[#002A3A] text-white pt-8 pb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Explore Everywhere</h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Discover amazing destinations around the world. Compare flights and find the best deals.
          </p>
          
          <div className="flex justify-center">
            <div className="bg-white rounded-lg p-4 max-w-md w-full">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Where are you flying from?" 
                  className="w-full border rounded-lg p-3 pr-10 text-gray-800"
                />
                <Plane className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              </div>
              <Button className="w-full mt-3 bg-[#0770E3] hover:bg-blue-700">
                Search Everywhere
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Destinations Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Popular destinations</h2>
          
          {isLoading ? (
            // Loading state
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full" />
                  <CardContent className="p-4">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            // Destinations grid
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.map((destination) => (
                <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 w-full overflow-hidden">
                    <img 
                      src={destination.imageUrl} 
                      alt={destination.name} 
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                      <div>
                        <h3 className="text-white text-xl font-bold">{destination.name}</h3>
                        <p className="text-white text-sm">{destination.country}</p>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-500">Flights from</p>
                        <p className="text-lg font-bold text-[#0770E3]">$299</p>
                      </div>
                      <Button className="bg-[#0770E3] hover:bg-blue-700">
                        Explore <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Travel Inspiration Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">Get inspired for your next trip</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-64 w-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1488085061387-422e29b40080?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=800&q=80" 
                  alt="Travel inspiration" 
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-white text-xl font-bold">City breaks for less</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-gray-600 mb-4">
                  Discover amazing deals on city breaks around the world.
                </p>
                <Button variant="outline" className="text-[#0770E3] border-[#0770E3] hover:bg-[#0770E3] hover:text-white">
                  Find out more
                </Button>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-64 w-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=800&q=80" 
                  alt="Beach vacation" 
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-white text-xl font-bold">Beach destinations</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-gray-600 mb-4">
                  Find the perfect beach getaway for your next vacation.
                </p>
                <Button variant="outline" className="text-[#0770E3] border-[#0770E3] hover:bg-[#0770E3] hover:text-white">
                  Find out more
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default ExploreEverywhere;
