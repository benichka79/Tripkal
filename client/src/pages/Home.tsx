import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import SearchForm from '@/components/SearchForm';
import ServiceCards from '@/components/ServiceCards';
import DestinationHero from '@/components/DestinationHero';
import InfoSection from '@/components/InfoSection';
import Footer from '@/components/Footer';

const Home: React.FC = () => {
  const { data: destinations, isLoading } = useQuery({
    queryKey: ['/api/destinations'],
  });

  return (
    <div>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-[#002A3A] text-white pt-4 pb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Millions of cheap flights. One simple search.</h1>
          
          {/* Search Form */}
          <SearchForm type="flights" />
        </div>
      </section>
      
      {/* Service Cards */}
      <ServiceCards />
      
      {/* Destination Hero */}
      <DestinationHero />
      
      {/* Info Section */}
      <InfoSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
