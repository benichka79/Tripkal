import React from 'react';
import { Link } from 'wouter';
import { Hotel, Car, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const ServiceCards: React.FC = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Hotels Card */}
          <Link href="/hotels">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                  <Hotel className="text-lg text-gray-700 mr-3" />
                  <h3 className="font-medium text-gray-800">Hotels</h3>
                </div>
                <p className="text-sm text-gray-600">Find deals on hotels, homes, and much more...</p>
              </CardContent>
            </Card>
          </Link>
          
          {/* Car Rental Card */}
          <Link href="/car-rental">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                  <Car className="text-lg text-gray-700 mr-3" />
                  <h3 className="font-medium text-gray-800">Car rental</h3>
                </div>
                <p className="text-sm text-gray-600">Search, compare, and book from thousands of car rentals</p>
              </CardContent>
            </Card>
          </Link>
          
          {/* Explore Card */}
          <Link href="/explore-everywhere">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                  <Globe className="text-lg text-gray-700 mr-3" />
                  <h3 className="font-medium text-gray-800">Explore everywhere</h3>
                </div>
                <p className="text-sm text-gray-600">Compare flights to anywhere, easily</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
