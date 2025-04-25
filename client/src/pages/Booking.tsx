import React, { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { FlightOffer } from '@/hooks/use-flight-api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from 'date-fns';
import { Clock } from 'lucide-react';

export default function Booking() {
  const [location, setLocation] = useLocation();
  const [selectedFlight, setSelectedFlight] = useState<FlightOffer | null>(null);
  const [cabinClass, setCabinClass] = useState<string>('ECONOMY');
  const [adults, setAdults] = useState<number>(1);
  const [children, setChildren] = useState<number>(0);
  const [infants, setInfants] = useState<number>(0);

  useEffect(() => {
    const storedFlight = localStorage.getItem('selectedFlight');
    if (storedFlight) {
      setSelectedFlight(JSON.parse(storedFlight));
    } else {
      setLocation('/flights');
    }
  }, []);

  if (!selectedFlight) {
    return null;
  }

  const formatPrice = (price: string, currency: string): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(parseFloat(price));
  };

  const formatDateTime = (dateTime: string): { date: string; time: string } => {
    const date = new Date(dateTime);
    return {
      date: format(date, 'EEE, MMM d'),
      time: format(date, 'h:mm a')
    };
  };

  const formatDuration = (durationStr: string): string => {
    const matches = durationStr.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
    if (!matches) return durationStr;

    const hours = matches[1] ? parseInt(matches[1]) : 0;
    const minutes = matches[2] ? parseInt(matches[2]) : 0;
    
    if (hours > 0 && minutes > 0) {
      return `${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h`;
    } else {
      return `${minutes}m`;
    }
  };

  const handleCabinClassChange = (value: string) => {
    console.log('Cabin class changed to:', value);
    setCabinClass(value);
  };

  const handlePassengerChange = (type: 'adults' | 'children' | 'infants', action: 'increase' | 'decrease') => {
    console.log(`Changing ${type}: ${action}`);
    switch (type) {
      case 'adults':
        setAdults(prev => action === 'increase' ? prev + 1 : Math.max(1, prev - 1));
        break;
      case 'children':
        setChildren(prev => action === 'increase' ? prev + 1 : Math.max(0, prev - 1));
        break;
      case 'infants':
        setInfants(prev => action === 'increase' ? prev + 1 : Math.max(0, prev - 1));
        break;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">Complete Your Booking</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Flight Details */}
            <div className="lg:col-span-2">
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Flight Details</h2>
                
                {selectedFlight.itineraries.map((itinerary, index) => {
                  const firstSegment = itinerary.segments[0];
                  const lastSegment = itinerary.segments[itinerary.segments.length - 1];
                  const departureInfo = formatDateTime(firstSegment.departure.at);
                  const arrivalInfo = formatDateTime(lastSegment.arrival.at);
                  
                  return (
                    <div key={index} className={`${index > 0 ? 'mt-6 pt-6 border-t' : ''}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-medium">
                            {index === 0 ? 'Outbound Flight' : 'Return Flight'}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {departureInfo.date} - {arrivalInfo.date}
                          </p>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatDuration(itinerary.duration)}
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <div className="text-center">
                          <div className="font-bold">{departureInfo.time}</div>
                          <div className="text-sm">{firstSegment.departure.iataCode}</div>
                        </div>
                        
                        <div className="flex-grow px-4">
                          <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                              <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center">
                              <span className="bg-white px-2 text-sm text-gray-500">
                                {itinerary.segments.length === 1 ? 'Direct' : `${itinerary.segments.length - 1} stop${itinerary.segments.length > 2 ? 's' : ''}`}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <div className="font-bold">{arrivalInfo.time}</div>
                          <div className="text-sm">{lastSegment.arrival.iataCode}</div>
                        </div>
                      </div>
                      
                      <div className="mt-4 text-sm text-gray-600">
                        Operated by {firstSegment.carrierCode} {firstSegment.number}
                      </div>
                    </div>
                  );
                })}
              </Card>
              
              {/* Passenger Details Form */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-4">Passenger Details</h2>
                
                {/* Cabin Class Selection */}
                <div className="mb-6">
                  <Label>Cabin Class</Label>
                  <Select 
                    defaultValue={cabinClass}
                    onValueChange={handleCabinClassChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ECONOMY">Economy</SelectItem>
                      <SelectItem value="PREMIUM_ECONOMY">Premium Economy</SelectItem>
                      <SelectItem value="BUSINESS">Business</SelectItem>
                      <SelectItem value="FIRST">First Class</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Passenger Count Selection */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Adults (12+ years)</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => handlePassengerChange('adults', 'decrease')}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{adults}</span>
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => handlePassengerChange('adults', 'increase')}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Children (2-11 years)</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => handlePassengerChange('children', 'decrease')}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{children}</span>
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => handlePassengerChange('children', 'increase')}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Infants (under 2 years)</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => handlePassengerChange('infants', 'decrease')}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{infants}</span>
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={() => handlePassengerChange('infants', 'increase')}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Price Summary */}
            <div>
              <Card className="p-6 sticky top-4">
                <h2 className="text-xl font-semibold mb-4">Price Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Base Fare</span>
                    <span>{formatPrice(selectedFlight.price.base, selectedFlight.price.currency)}</span>
                  </div>
                  
                  {selectedFlight.price.fees.map((fee, index) => (
                    <div key={index} className="flex justify-between text-sm text-gray-600">
                      <span>{fee.type}</span>
                      <span>{formatPrice(fee.amount, selectedFlight.price.currency)}</span>
                    </div>
                  ))}
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-lg">
                        {formatPrice(selectedFlight.price.grandTotal, selectedFlight.price.currency)}
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full mt-4 bg-[#0770E3] hover:bg-blue-700"
                    onClick={() => setLocation('/booking/summary')}
                  >
                    Complete Booking
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
} 