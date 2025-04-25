import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useSearchFlights, type SearchParams, type FlightOffer, type Itinerary, FlightOffersResponse } from '@/hooks/use-flight-api';
import { format, parseISO, intervalToDuration } from 'date-fns';
import { Plane, ArrowRight, Clock, Users, Filter, X, LoaderCircle } from 'lucide-react';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// Format price
function formatPrice(price: string, currency: string): string {
  const numericPrice = parseFloat(price);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(numericPrice);
}

// Format duration
function formatDuration(durationStr: string): string {
  // Convert ISO 8601 duration to readable format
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
}

// Format date and time
function formatDateTime(dateTime: string): { date: string; time: string } {
  const date = parseISO(dateTime);
  return {
    date: format(date, 'EEE, MMM d'),
    time: format(date, 'h:mm a')
  };
}

export default function FlightResults() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  // Extract search parameters
  const [searchCriteria, setSearchCriteria] = useState<SearchParams | null>(null);
  const [sortBy, setSortBy] = useState<'price' | 'duration'>('price');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [directOnly, setDirectOnly] = useState<boolean>(false);

  // Prepare search parameters
  useEffect(() => {
    const params: SearchParams = {
      originLocationCode: searchParams.get('origin') || '',
      destinationLocationCode: searchParams.get('destination') || '',
      departureDate: searchParams.get('departureDate') || '',
      adults: parseInt(searchParams.get('adults') || '1'),
    };

    // Add optional parameters if present
    if (searchParams.get('returnDate')) {
      params.returnDate = searchParams.get('returnDate') || '';
    }
    
    if (searchParams.get('children')) {
      params.children = parseInt(searchParams.get('children') || '0');
    }
    
    if (searchParams.get('infants')) {
      params.infants = parseInt(searchParams.get('infants') || '0');
    }
    
    if (searchParams.get('travelClass')) {
      params.travelClass = searchParams.get('travelClass') as any;
    }
    
    if (searchParams.get('nonStop') === 'true') {
      params.nonStop = true;
      setDirectOnly(true);
    }

    // Set max number of results
    params.max = 50;

    setSearchCriteria(params);
  }, [location]);

  // Fetch flight results using the API hook
  const { data: flightResults, isLoading, isError, error } = useSearchFlights(searchCriteria);

  // Get unique airlines
  const airlines = flightResults?.data?.data 
    ? Array.from(new Set(flightResults.data.data.flatMap((offer: FlightOffer) => offer.validatingAirlineCodes)))
    : [];

  // Filter and sort results
  const filteredResults = flightResults?.data?.data 
    ? flightResults.data.data.filter((offer: FlightOffer) => {
        // Filter by direct flights if enabled
        if (directOnly) {
          const allDirect = offer.itineraries.every((it) => 
            it.segments.length === 1
          );
          if (!allDirect) return false;
        }
        
        // Filter by selected airlines
        if (selectedAirlines.length > 0) {
          const hasSelectedAirline = offer.validatingAirlineCodes.some((code) => 
            selectedAirlines.includes(code)
          );
          if (!hasSelectedAirline) return false;
        }
        
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price') {
          return parseFloat(a.price.total) - parseFloat(b.price.total);
        } else if (sortBy === 'duration') {
          // Get total duration across all itineraries
          const getDuration = (offer: FlightOffer) => {
            return offer.itineraries.reduce((total: number, it: Itinerary) => {
              const matches = it.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
              if (!matches) return total;
              const hours = matches[1] ? parseInt(matches[1]) : 0;
              const minutes = matches[2] ? parseInt(matches[2]) : 0;
              return total + hours * 60 + minutes;
            }, 0);
          };
          
          return getDuration(a) - getDuration(b);
        }
        return 0;
      })
    : [];

  // Get airline name from code
  const getAirlineName = (code: string) => {
    if (!flightResults?.data?.dictionaries?.carriers) {
      return code;
    }
    return flightResults.data.dictionaries.carriers[code] || code;
  };

  const handleSelectFlight = (offer: FlightOffer) => {
    // Store the selected flight in localStorage or state management
    localStorage.setItem('selectedFlight', JSON.stringify(offer));
    
    // Navigate to the booking page
    setLocation('/booking');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-6">
        {/* Search summary */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">Flight Results</h1>
          {searchCriteria && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium">{searchCriteria.originLocationCode}</span>
              <ArrowRight className="h-4 w-4" />
              <span className="font-medium">{searchCriteria.destinationLocationCode}</span>
              <span>·</span>
              <span>{searchCriteria.departureDate}</span>
              {searchCriteria.returnDate && (
                <>
                  <span>-</span>
                  <span>{searchCriteria.returnDate}</span>
                </>
              )}
              <span>·</span>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                <span>
                  {searchCriteria.adults} {searchCriteria.adults === 1 ? 'adult' : 'adults'}
                  {searchCriteria.children ? `, ${searchCriteria.children} children` : ''}
                  {searchCriteria.infants ? `, ${searchCriteria.infants} infants` : ''}
                </span>
              </div>
              <span>·</span>
              <span>{searchCriteria.travelClass?.replace('_', ' ').toLowerCase() || 'economy'}</span>
            </div>
          )}
        </div>

        {/* Sort and filter controls */}
        <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm">Sort by:</span>
            <Select value={sortBy} onValueChange={(value: 'price' | 'duration') => setSortBy(value)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price">Price (Lowest first)</SelectItem>
                <SelectItem value="duration">Duration (Shortest first)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            variant="outline" 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1"
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
            {(selectedAirlines.length > 0 || directOnly) && (
              <Badge variant="secondary" className="ml-1 bg-blue-100">
                {selectedAirlines.length + (directOnly ? 1 : 0)}
              </Badge>
            )}
          </Button>
        </div>
        
        {/* Filters panel */}
        {showFilters && (
          <Card className="mb-4 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium">Filters</h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setSelectedAirlines([]);
                  setDirectOnly(false);
                }}
                className="text-sm"
              >
                Clear all
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Airline filter */}
              <div>
                <h4 className="font-medium mb-2">Airlines</h4>
                <div className="space-y-1 max-h-60 overflow-y-auto">
                  {airlines.map(code => (
                    <div key={code} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`airline-${code}`}
                        checked={selectedAirlines.includes(code)}
                        onChange={() => {
                          if (selectedAirlines.includes(code)) {
                            setSelectedAirlines(prev => prev.filter(c => c !== code));
                          } else {
                            setSelectedAirlines(prev => [...prev, code]);
                          }
                        }}
                        className="rounded"
                      />
                      <label htmlFor={`airline-${code}`} className="text-sm">
                        {getAirlineName(code)}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Other filters */}
              <div>
                <h4 className="font-medium mb-2">Flight type</h4>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={directOnly}
                    onCheckedChange={setDirectOnly}
                    id="direct-flights"
                  />
                  <label htmlFor="direct-flights" className="text-sm cursor-pointer">Direct flights only</label>
                </div>
              </div>
            </div>
          </Card>
        )}
        
        {/* Loading state */}
        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <LoaderCircle className="h-8 w-8 animate-spin text-blue-500" />
            <span className="ml-2">Searching for the best flights...</span>
          </div>
        )}
        
        {/* Error state */}
        {isError && (
          <Alert variant="destructive" className="my-4">
            <AlertDescription>
              {(error as any)?.message || 'An error occurred while searching for flights. Please try again.'}
            </AlertDescription>
          </Alert>
        )}
        
        {/* No results */}
        {!isLoading && !isError && filteredResults && filteredResults.length === 0 && (
          <div className="text-center py-10">
            <h3 className="text-lg font-semibold mb-2">No flights found</h3>
            <p className="text-gray-500 mb-4">
              We couldn't find any flights matching your search criteria.
            </p>
            <Button variant="outline" onClick={() => window.history.back()}>
              Modify search
            </Button>
          </div>
        )}
        
        {/* Flight results list */}
        {!isLoading && filteredResults && filteredResults.length > 0 && (
          <div className="space-y-4">
            {filteredResults.map((offer, index) => {
              const currency = offer.price.currency;
              const totalPrice = formatPrice(offer.price.total, currency);
              
              return (
                <Card key={offer.id} className="p-4">
                  {/* Flight summary */}
                  <div className="flex flex-col md:flex-row justify-between mb-4">
                    <div className="flex-grow">
                      <div className="flex items-center mb-2">
                        <Badge variant="outline" className="mr-2">
                          {offer.validatingAirlineCodes.map(code => getAirlineName(code)).join(', ')}
                        </Badge>
                        {offer.oneWay && <Badge>One way</Badge>}
                      </div>
                      
                      {/* Itineraries */}
                      {offer.itineraries.map((itinerary, itIndex) => {
                        const firstSegment = itinerary.segments[0];
                        const lastSegment = itinerary.segments[itinerary.segments.length - 1];
                        const duration = formatDuration(itinerary.duration);
                        const stops = itinerary.segments.length - 1;
                        
                        const departureInfo = formatDateTime(firstSegment.departure.at);
                        const arrivalInfo = formatDateTime(lastSegment.arrival.at);
                        
                        return (
                          <div key={itIndex} className={`${itIndex > 0 ? 'mt-4 pt-4 border-t' : ''}`}>
                            <div className="flex flex-col sm:flex-row justify-between mb-2">
                              <div className="flex items-center mb-2 sm:mb-0">
                                <div className="text-center mr-4">
                                  <div className="font-bold">{departureInfo.time}</div>
                                  <div className="text-sm text-gray-500">{departureInfo.date}</div>
                                  <div className="text-xs">{firstSegment.departure.iataCode}</div>
                                </div>
                                
                                <div className="flex flex-col items-center mx-2">
                                  <div className="text-xs text-gray-500">{duration}</div>
                                  <div className="relative w-24 h-px bg-gray-300 my-1">
                                    {stops > 0 && (
                                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-400"></div>
                                    )}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {stops === 0 ? 'Direct' : `${stops} stop${stops > 1 ? 's' : ''}`}
                                  </div>
                                </div>
                                
                                <div className="text-center ml-4">
                                  <div className="font-bold">{arrivalInfo.time}</div>
                                  <div className="text-sm text-gray-500">{arrivalInfo.date}</div>
                                  <div className="text-xs">{lastSegment.arrival.iataCode}</div>
                                </div>
                              </div>
                              
                              <div className="flex items-center">
                                <div className="flex items-center text-sm text-gray-600">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {duration}
                                </div>
                              </div>
                            </div>
                            
                            {/* Show first airline for each itinerary */}
                            <div className="text-sm text-gray-600">
                              Operated by {getAirlineName(firstSegment.carrierCode)}
                              {itinerary.segments.length > 1 ? ` + ${itinerary.segments.length - 1} more` : ''}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-4 md:mt-0 md:ml-4 flex flex-col items-end justify-between">
                      <div className="text-2xl font-bold text-[#0770E3]">{totalPrice}</div>
                      <div className="text-sm text-gray-500">Total price for all passengers</div>
                      <Button 
                        className="mt-2 bg-[#0770E3] hover:bg-blue-700"
                        onClick={() => handleSelectFlight(offer)}
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                  
                  {/* Flight details accordion */}
                  <Accordion type="single" collapsible>
                    <AccordionItem value="details">
                      <AccordionTrigger className="text-sm">
                        Flight details
                      </AccordionTrigger>
                      <AccordionContent>
                        {offer.itineraries.map((itinerary, itIndex) => (
                          <div key={itIndex} className={`${itIndex > 0 ? 'mt-4 pt-4 border-t' : ''}`}>
                            <h4 className="font-medium mb-2">
                              {itIndex === 0 ? 'Outbound' : 'Return'} · {formatDuration(itinerary.duration)}
                            </h4>
                            
                            {itinerary.segments.map((segment, segIndex) => {
                              const departureInfo = formatDateTime(segment.departure.at);
                              const arrivalInfo = formatDateTime(segment.arrival.at);
                              
                              return (
                                <div key={segIndex} className={`${segIndex > 0 ? 'mt-4 pt-4 border-t border-dashed' : ''}`}>
                                  <div className="flex justify-between mb-2">
                                    <div>
                                      <div className="font-semibold">{getAirlineName(segment.carrierCode)}</div>
                                      <div className="text-sm text-gray-600">
                                        Flight {segment.carrierCode} {segment.number}
                                      </div>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                      {formatDuration(segment.duration)}
                                    </div>
                                  </div>
                                  
                                  <div className="flex items-start mb-1">
                                    <div className="text-center mr-4">
                                      <div className="font-bold">{departureInfo.time}</div>
                                      <div className="text-sm">{departureInfo.date}</div>
                                    </div>
                                    
                                    <div className="flex-grow">
                                      <div className="font-semibold">
                                        {segment.departure.iataCode}
                                        {segment.departure.terminal && ` Terminal ${segment.departure.terminal}`}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="flex items-start">
                                    <div className="text-center mr-4">
                                      <div className="font-bold">{arrivalInfo.time}</div>
                                      <div className="text-sm">{arrivalInfo.date}</div>
                                    </div>
                                    
                                    <div className="flex-grow">
                                      <div className="font-semibold">
                                        {segment.arrival.iataCode}
                                        {segment.arrival.terminal && ` Terminal ${segment.arrival.terminal}`}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ))}
                        
                        <Separator className="my-4" />
                        
                        {/* Price breakdown */}
                        <div>
                          <h4 className="font-medium mb-2">Price details</h4>
                          <div className="space-y-1 text-sm">
                            {offer.travelerPricings.map((pricing, index) => (
                              <div key={index} className="flex justify-between">
                                <span>
                                  {pricing.travelerType === 'ADULT' ? 'Adult' : 
                                   pricing.travelerType === 'CHILD' ? 'Child' : 
                                   pricing.travelerType === 'INFANT' ? 'Infant' : 
                                   pricing.travelerType}
                                </span>
                                <span>
                                  {formatPrice(pricing.price.total, pricing.price.currency)}
                                </span>
                              </div>
                            ))}
                            <Separator className="my-2" />
                            <div className="flex justify-between font-semibold">
                              <span>Total</span>
                              <span>{totalPrice}</span>
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </Card>
              );
            })}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}