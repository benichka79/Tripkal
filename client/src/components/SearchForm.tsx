import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { useLocation } from 'wouter';
import { SearchFormData, SearchType } from '@/lib/types';
import { format } from 'date-fns';
import {
  Plane,
  Hotel,
  Car,
  ArrowRight,
  Calendar as CalendarIcon,
  Users
} from 'lucide-react';
import DatePicker from './DatePicker';
import AirportInput from './AirportInput';

interface SearchFormProps {
  type?: SearchType;
  className?: string;
}

const formSchema = z.object({
  origin: z.string().min(2, {
    message: "Origin must be at least 2 characters.",
  }),
  originCode: z.string().min(1, {
    message: "Origin code is required.",
  }),
  destination: z.string().min(2, {
    message: "Destination must be at least 2 characters.",
  }),
  destinationCode: z.string().min(1, {
    message: "Destination code is required.",
  }),
  departDate: z.date({
    required_error: "Please select a departure date",
  }),
  returnDate: z.date().optional(),
  travelers: z.object({
    adults: z.number().min(1).max(9).default(1),
    children: z.number().min(0).max(9).default(0),
    infants: z.number().min(0).max(9).default(0),
  }),
  cabinClass: z.enum(['Economy', 'PremiumEconomy', 'Business', 'First']).default('Economy'),
  nearbyAirports: z.boolean().default(false),
  directFlights: z.boolean().default(false),
});

const SearchForm: React.FC<SearchFormProps> = ({ type = 'flights', className }) => {
  const [, setLocation] = useLocation();
  const [isMultiCity, setIsMultiCity] = useState(false);

  const form = useForm<SearchFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      origin: "Israel (IL)",
      originCode: "IL",
      destination: "",
      destinationCode: "",
      departDate: undefined,
      returnDate: undefined,
      travelers: {
        adults: 1,
        children: 0,
        infants: 0,
      },
      cabinClass: 'Economy',
      nearbyAirports: false,
      directFlights: false,
    },
  });

  const handleSubmit = (data: SearchFormData) => {
    console.log('Search form data:', data);
    
    if (type === 'flights') {
      // Validate required fields
      if (!data.departDate) {
        form.setError('departDate', {
          type: 'required',
          message: 'Please select a departure date'
        });
        return;
      }

      // Create query params for flight search
      const queryParams = new URLSearchParams({
        origin: data.originCode,
        destination: data.destinationCode,
        departureDate: format(data.departDate, 'yyyy-MM-dd'),
        adults: String(data.travelers.adults)
      });
      
      // Add return date if available
      if (data.returnDate) {
        queryParams.append('returnDate', format(data.returnDate, 'yyyy-MM-dd'));
      }
      
      // Add other optional parameters
      if (data.travelers.children > 0) {
        queryParams.append('children', String(data.travelers.children));
      }
      
      if (data.travelers.infants > 0) {
        queryParams.append('infants', String(data.travelers.infants));
      }
      
      // Map cabinClass to Amadeus API format
      const cabinClassMap: Record<string, string> = {
        'Economy': 'ECONOMY',
        'PremiumEconomy': 'PREMIUM_ECONOMY',
        'Business': 'BUSINESS',
        'First': 'FIRST'
      };
      
      queryParams.append('travelClass', cabinClassMap[data.cabinClass]);
      
      if (data.directFlights) {
        queryParams.append('nonStop', 'true');
      }
      
      // Redirect to flight results page
      setLocation(`/flights/results?${queryParams.toString()}`);
    } else if (type === 'hotels') {
      setLocation('/hotels?search=true');
    } else if (type === 'carRental') {
      setLocation('/car-rental?search=true');
    }
  };

  const getTravelerSummary = () => {
    const { adults, children, infants } = form.getValues().travelers;
    const total = adults + children + infants;
    const travelers = `${total} ${total === 1 ? 'traveler' : 'travelers'}`;
    return `${travelers}, ${form.getValues().cabinClass}`;
  };

  const getIcon = () => {
    switch (type) {
      case 'flights':
        return <Plane className="h-4 w-4 text-gray-400" />;
      case 'hotels':
        return <Hotel className="h-4 w-4 text-gray-400" />;
      case 'carRental':
        return <Car className="h-4 w-4 text-gray-400" />;
      default:
        return <Plane className="h-4 w-4 text-gray-400" />;
    }
  };

  const toggleMultiCity = () => {
    setIsMultiCity(!isMultiCity);
  };

  return (
    <div className={cn("bg-white rounded-lg shadow-lg overflow-hidden", className)}>
      {type === 'flights' && (
        <Button
          type="button"
          variant="ghost"
          className="flex items-center text-sm mb-2 ml-4 mt-4 hover:text-gray-200 text-gray-600"
          onClick={toggleMultiCity}
        >
          <ArrowRight className="mr-2 h-4 w-4" />
          {isMultiCity ? 'Switch to return flight' : 'Create a multi-city route'}
        </Button>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="sm:flex flex-col">
          <div className="md:flex">
            {/* Origin */}
            <div className="p-3 border-b md:border-b-0 md:border-r border-gray-200 md:flex-1">
              <FormField
                control={form.control}
                name="origin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-gray-500 font-medium">From</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <AirportInput
                          label=""
                          value={field.value}
                          onChange={(display, code) => {
                            form.setValue('origin', display);
                            form.setValue('originCode', code);
                          }}
                          placeholder="Country, city or airport"
                          className="w-full text-gray-800 text-base border-0 focus-visible:ring-0 p-0 h-auto"
                        />
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            
            {/* Destination */}
            <div className="p-3 border-b md:border-b-0 md:border-r border-gray-200 md:flex-1">
              <FormField
                control={form.control}
                name="destination"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-gray-500 font-medium">To</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <AirportInput
                          label=""
                          value={field.value}
                          onChange={(display, code) => {
                            form.setValue('destination', display);
                            form.setValue('destinationCode', code);
                          }}
                          placeholder="Country, city or airport"
                          className="w-full text-gray-800 text-base border-0 focus-visible:ring-0 p-0 h-auto"
                        />
                      </div>
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            
            {/* Depart */}
            <div className="p-3 border-b md:border-b-0 md:border-r border-gray-200 md:flex-1">
              <FormField
                control={form.control}
                name="departDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-gray-500 font-medium">Depart</FormLabel>
                    <FormControl>
                      <DatePicker 
                        date={field.value}
                        setDate={field.onChange}
                        placeholder="Add date"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            
            {/* Return */}
            {!isMultiCity && (
              <div className="p-3 border-b md:border-b-0 md:border-r border-gray-200 md:flex-1">
                <FormField
                  control={form.control}
                  name="returnDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-gray-500 font-medium">Return</FormLabel>
                      <FormControl>
                        <DatePicker 
                          date={field.value}
                          setDate={field.onChange}
                          placeholder="Add date"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            )}
            
            {/* Travelers */}
            <div className="p-3 border-b md:border-b-0 md:flex-1">
              <FormLabel className="block text-xs text-gray-500 font-medium">Travelers and cabin class</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between text-left font-normal p-0 h-auto"
                  >
                    <span className="text-gray-800 text-base">
                      {getTravelerSummary()}
                    </span>
                    <Users className="h-4 w-4 text-gray-400" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-72">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Passengers</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Adults (12+ years)</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const current = form.getValues().travelers.adults;
                                if (current > 1) {
                                  form.setValue('travelers.adults', current - 1);
                                }
                              }}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                              -
                            </button>
                            <span className="w-8 text-center">{form.getValues().travelers.adults}</span>
                            <button
                              type="button"
                              onClick={() => {
                                const current = form.getValues().travelers.adults;
                                if (current < 9) {
                                  form.setValue('travelers.adults', current + 1);
                                }
                              }}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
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
                              onClick={() => {
                                const current = form.getValues().travelers.children;
                                if (current > 0) {
                                  form.setValue('travelers.children', current - 1);
                                }
                              }}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                              -
                            </button>
                            <span className="w-8 text-center">{form.getValues().travelers.children}</span>
                            <button
                              type="button"
                              onClick={() => {
                                const current = form.getValues().travelers.children;
                                if (current < 9) {
                                  form.setValue('travelers.children', current + 1);
                                }
                              }}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Infants (0-1 years)</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const current = form.getValues().travelers.infants;
                                if (current > 0) {
                                  form.setValue('travelers.infants', current - 1);
                                }
                              }}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                              -
                            </button>
                            <span className="w-8 text-center">{form.getValues().travelers.infants}</span>
                            <button
                              type="button"
                              onClick={() => {
                                const current = form.getValues().travelers.infants;
                                if (current < 9) {
                                  form.setValue('travelers.infants', current + 1);
                                }
                              }}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-2">Cabin class</h3>
                      <div className="space-y-2">
                        {(['Economy', 'PremiumEconomy', 'Business', 'First'] as const).map((cabinClass) => (
                          <label key={cabinClass} className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="cabinClass"
                              checked={form.getValues().cabinClass === cabinClass}
                              onChange={() => form.setValue('cabinClass', cabinClass)}
                              className="rounded-full"
                            />
                            <span>{cabinClass}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          {/* Search Options */}
          <div className="bg-gray-50 px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col sm:flex-row sm:space-x-6 mb-3 md:mb-0">
              <FormField
                control={form.control}
                name="nearbyAirports"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <label className="text-sm text-gray-700">
                      Add nearby airports
                    </label>
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="directFlights"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center space-x-2 space-y-0 mt-2 sm:mt-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <label className="text-sm text-gray-700">
                      Direct flights
                    </label>
                  </FormItem>
                )}
              />
            </div>
            <Button 
              type="submit" 
              className="bg-[#0770E3] hover:bg-blue-700 text-white"
            >
              Search
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default SearchForm;
