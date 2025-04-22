import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { CalendarIcon, Plane } from 'lucide-react';
import { useLocation } from 'wouter';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import AirportInput from '@/components/AirportInput';

// Define form validation schema
const formSchema = z.object({
  trip: z.enum(['roundtrip', 'oneway']),
  origin: z.string().min(1, 'Origin is required'),
  originCode: z.string().min(1, 'Origin airport is required'),
  destination: z.string().min(1, 'Destination is required'),
  destinationCode: z.string().min(1, 'Destination airport is required'),
  departDate: z.date({
    required_error: 'Departure date is required',
  }),
  returnDate: z.date().optional(),
  adults: z.number().min(1).max(9),
  children: z.number().min(0).max(9),
  infants: z.number().min(0).max(9),
  cabinClass: z.enum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']),
  directFlights: z.boolean().default(false),
});

export type FlightSearchFormValues = z.infer<typeof formSchema>;

interface FlightSearchFormProps {
  onSearch?: (values: FlightSearchFormValues) => void;
  className?: string;
}

export default function FlightSearchForm({ onSearch, className = '' }: FlightSearchFormProps) {
  const [, navigate] = useLocation();

  // Initialize form with default values
  const form = useForm<FlightSearchFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      trip: 'roundtrip',
      origin: '',
      originCode: '',
      destination: '',
      destinationCode: '',
      departDate: new Date(),
      adults: 1,
      children: 0,
      infants: 0,
      cabinClass: 'ECONOMY',
      directFlights: false,
    },
  });

  // Function to handle form submission
  function onSubmit(values: FlightSearchFormValues) {
    if (onSearch) {
      onSearch(values);
    } else {
      // Create query string for search results
      const queryParams = new URLSearchParams({
        originCode: values.originCode,
        destinationCode: values.destinationCode,
        departDate: format(values.departDate, 'yyyy-MM-dd'),
        adults: String(values.adults),
        children: String(values.children),
        infants: String(values.infants),
        cabinClass: values.cabinClass,
        directFlights: String(values.directFlights),
      });

      if (values.trip === 'roundtrip' && values.returnDate) {
        queryParams.append('returnDate', format(values.returnDate, 'yyyy-MM-dd'));
      }

      navigate(`/flights/results?${queryParams.toString()}`);
    }
  }

  const tripType = form.watch('trip');

  return (
    <Card className={`p-4 shadow-md ${className}`}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-4">
            {/* Trip Type Selection */}
            <FormField
              control={form.control}
              name="trip"
              render={({ field }) => (
                <FormItem>
                  <Tabs
                    defaultValue={field.value}
                    className="w-full"
                    onValueChange={field.onChange}
                  >
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="roundtrip">Round Trip</TabsTrigger>
                      <TabsTrigger value="oneway">One Way</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Origin */}
              <FormField
                control={form.control}
                name="originCode"
                render={({ field }) => (
                  <FormItem>
                    <AirportInput
                      label="From"
                      value={form.watch('origin')}
                      onChange={(display, code) => {
                        form.setValue('origin', display);
                        form.setValue('originCode', code);
                      }}
                      placeholder="Enter city or airport"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Destination */}
              <FormField
                control={form.control}
                name="destinationCode"
                render={({ field }) => (
                  <FormItem>
                    <AirportInput
                      label="To"
                      value={form.watch('destination')}
                      onChange={(display, code) => {
                        form.setValue('destination', display);
                        form.setValue('destinationCode', code);
                      }}
                      placeholder="Enter city or airport"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Departure Date */}
              <FormField
                control={form.control}
                name="departDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Departure Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date(new Date().setHours(0, 0, 0, 0))
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Return Date (Only visible for roundtrip) */}
              {tripType === 'roundtrip' && (
                <FormField
                  control={form.control}
                  name="returnDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Return Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value || undefined}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < form.getValues('departDate') || 
                              date < new Date(new Date().setHours(0, 0, 0, 0))
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Adults */}
              <FormField
                control={form.control}
                name="adults"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adults</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(parseInt(value))}
                      defaultValue={field.value.toString()}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Adults" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Children */}
              <FormField
                control={form.control}
                name="children"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Children</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(parseInt(value))}
                      defaultValue={field.value.toString()}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Children" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Infants */}
              <FormField
                control={form.control}
                name="infants"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Infants</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(parseInt(value))}
                      defaultValue={field.value.toString()}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Infants" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {[0, 1, 2, 3, 4].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Cabin Class */}
              <FormField
                control={form.control}
                name="cabinClass"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Class</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Class" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ECONOMY">Economy</SelectItem>
                        <SelectItem value="PREMIUM_ECONOMY">Premium Economy</SelectItem>
                        <SelectItem value="BUSINESS">Business</SelectItem>
                        <SelectItem value="FIRST">First</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Additional Options */}
            <div className="flex items-center space-x-2">
              <FormField
                control={form.control}
                name="directFlights"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="cursor-pointer">Direct flights only</FormLabel>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Search Button */}
            <Button 
              type="submit" 
              className="w-full bg-[#0770E3] hover:bg-blue-700"
              size="lg"
            >
              <Plane className="mr-2 h-4 w-4" />
              Search Flights
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
}