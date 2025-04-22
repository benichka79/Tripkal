import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

const DestinationHero: React.FC = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-xl">
          {/* Hero Image */}
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400&q=80" 
            alt="Group of travelers looking at sunset over mountains" 
            className="w-full h-80 md:h-96 object-cover"
          />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center p-8">
            <p className="text-white font-medium mb-2">Can't decide where to go?</p>
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-6">Explore every<br />destination</h2>
            <Link href="/explore-everywhere">
              <Button 
                className="bg-white text-gray-800 hover:bg-gray-100 font-medium rounded-md py-3 px-6 inline-block transition-colors shadow-md w-max"
              >
                Search flights Everywhere
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationHero;
