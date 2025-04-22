import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Car,
  MapPin,
  Calendar,
  Users,
  ArrowRight,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { carRentals } from '@/lib/mockData';

const CarRental: React.FC = () => {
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
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Find the perfect rental car</h1>
          
          {/* Car Rental Search Form would go here */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-gray-800">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1">Pick-up location</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="City or airport"
                    className="w-full border rounded-md px-3 py-2"
                  />
                  <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1">Pick-up date</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Add date"
                    className="w-full border rounded-md px-3 py-2"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1">Drop-off date</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Add date"
                    className="w-full border rounded-md px-3 py-2"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs text-gray-500 font-medium mb-1">Driver's age</label>
                <div className="relative">
                  <select className="w-full border rounded-md px-3 py-2 appearance-none">
                    <option>25-70</option>
                    <option>23-24</option>
                    <option>21-22</option>
                    <option>19-20</option>
                  </select>
                  <Users className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <Button className="bg-[#0770E3] hover:bg-blue-700">
                Search Cars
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
              <h2 className="text-xl font-bold mb-4">Car rental results</h2>
              
              {isLoading ? (
                // Loading state
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i} className="w-full">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <Skeleton className="h-40 w-60" />
                          <div className="flex-1 space-y-4">
                            <Skeleton className="h-6 w-40" />
                            <Skeleton className="h-4 w-full" />
                            <div className="flex gap-2">
                              <Skeleton className="h-6 w-20" />
                              <Skeleton className="h-6 w-20" />
                              <Skeleton className="h-6 w-20" />
                            </div>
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
                  {carRentals.map((car) => (
                    <Card key={car.id} className="w-full hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="h-40 md:w-60 overflow-hidden rounded-md">
                            <img
                              src={car.imageUrl}
                              alt={`${car.company} ${car.carType}`}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <Car className="text-[#0770E3] mr-2" />
                              <h3 className="font-medium">{car.carType} - {car.company}</h3>
                            </div>
                            
                            <p className="text-sm text-gray-500 mb-3">Pickup location: {car.pickupLocation}</p>
                            
                            <div className="flex flex-wrap gap-2 mb-3">
                              {car.features.map((feature, i) => (
                                <span key={i} className="inline-flex items-center text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                                  <Check className="h-3 w-3 mr-1 text-green-500" />
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end space-y-2">
                            <div>
                              <p className="text-2xl font-bold text-[#0770E3]">${car.pricePerDay}</p>
                              <p className="text-xs text-gray-500">per day</p>
                            </div>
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
              <h2 className="text-2xl font-bold mb-4">Ready to hit the road?</h2>
              <p className="text-gray-600 mb-8">Search for rental cars using the form above</p>
              <img 
                src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&h=400&q=80" 
                alt="Car on the road" 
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

export default CarRental;
