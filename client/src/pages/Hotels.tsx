import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Hotel as HotelIcon,
  Star,
  MapPin,
  Coffee,
  Wifi,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { hotels } from '@/lib/mockData';

const Hotels: React.FC = () => {
  const [searchParams] = useLocation();
  const isSearching = searchParams.includes('search=true');
  
  const { data: destinations, isLoading: isDestinationsLoading } = useQuery({
    queryKey: ['/api/destinations'],
  });

  const isLoading = false; // This would normally be set based on API call status

  return (
    <div>
      <Header />
      
      {/* Search Section */}
      <section className="bg-[#002A3A] text-white pt-4 pb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Find and book your perfect hotel</h1>
          
          {/* Hotel Search Form would go here */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-gray-800">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1">Destination</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="City, region or hotel name"
                    className="w-full border rounded-md px-3 py-2"
                  />
                  <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1">Check-in / Check-out</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Add dates"
                    className="w-full border rounded-md px-3 py-2"
                  />
                  <Star className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1">Guests</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Add guests"
                    className="w-full border rounded-md px-3 py-2"
                  />
                  <HotelIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <Button className="bg-[#0770E3] hover:bg-blue-700">
                Search Hotels
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Results Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {isSearching && (
            <>
              <h2 className="text-xl font-bold mb-4">Hotel results</h2>
              
              {isLoading ? (
                // Loading state
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="w-full">
                      <div className="h-48 w-full">
                        <Skeleton className="h-full w-full" />
                      </div>
                      <CardContent className="p-4">
                        <Skeleton className="h-6 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-1/2 mb-2" />
                        <Skeleton className="h-4 w-1/4 mb-4" />
                        <Skeleton className="h-8 w-full" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                // Results
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hotels.map((hotel) => (
                    <Card key={hotel.id} className="w-full overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="h-48 w-full overflow-hidden">
                        <img
                          src={hotel.imageUrl}
                          alt={hotel.name}
                          className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-1">{hotel.name}</h3>
                        <div className="flex text-yellow-500 mb-2">
                          {[...Array(hotel.stars)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {hotel.amenities.slice(0, 3).map((amenity, i) => (
                            <span 
                              key={i}
                              className="inline-flex items-center text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full"
                            >
                              {amenity === 'Wi-Fi' && <Wifi className="h-3 w-3 mr-1" />}
                              {amenity === 'Pool' && <Sparkles className="h-3 w-3 mr-1" />}
                              {amenity === 'Restaurant' && <Coffee className="h-3 w-3 mr-1" />}
                              {amenity}
                            </span>
                          ))}
                          {hotel.amenities.length > 3 && (
                            <span className="text-xs text-gray-500">+{hotel.amenities.length - 3} more</span>
                          )}
                        </div>
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="font-bold text-xl text-[#0770E3]">${hotel.pricePerNight}</span>
                            <span className="text-sm text-gray-500"> / night</span>
                          </div>
                          <Button className="bg-[#0770E3] hover:bg-blue-700">View Deal</Button>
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
              <h2 className="text-2xl font-bold mb-4">Find your perfect stay</h2>
              <p className="text-gray-600 mb-8">Search for hotels, apartments, and more</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <img 
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80" 
                  alt="Luxury hotel room" 
                  className="rounded-lg w-full h-64 object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80" 
                  alt="Hotel lobby" 
                  className="rounded-lg w-full h-64 object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Hotels;
