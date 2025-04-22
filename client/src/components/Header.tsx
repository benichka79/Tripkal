import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { 
  Plane, 
  Hotel, 
  Car, 
  Globe,
  Heart, 
  User, 
  Menu 
} from 'lucide-react';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className }) => {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  return (
    <header className={`bg-[#002A3A] text-white ${className}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <svg className="h-8" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M29.171 16c0 7.275-5.896 13.171-13.171 13.171C8.725 29.171 2.829 23.275 2.829 16c0-7.275 5.896-13.171 13.171-13.171 7.275 0 13.171 5.896 13.171 13.171Z"
                fill="#fff"
              />
              <path
                d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12 12-5.373 12-12S22.627 4 16 4Zm5.883 16.047-3.134 3.134a.8.8 0 0 1-1.132 0l-3.134-3.134a.8.8 0 0 1 0-1.131l3.134-3.134a.8.8 0 0 1 1.132 0l3.134 3.134a.8.8 0 0 1 0 1.131Zm0-6.963-7.085 7.085a.8.8 0 0 1-1.131 0l-3.134-3.134a.8.8 0 0 1 0-1.131l7.085-7.085a.8.8 0 0 1 1.131 0l3.134 3.134a.8.8 0 0 1 0 1.131Z"
                fill="#0770E3"
              />
              <path
                d="M40 9h6.5C49.532 9 52 11.467 52 14.5S49.532 20 46.5 20H40V9Zm6.5 8.5c1.93 0 3.5-1.57 3.5-3.5s-1.57-3.5-3.5-3.5H42v7h4.5ZM58 9h2v11h-2V9ZM70 9h2v11h-2v-4h-6v4h-2V9h2v5h6V9Z"
                fill="#fff"
              />
              <path
                d="M76.25 20h-2l4-11h1.5l4 11h-2l-.8-2.2h-4l-.7 2.2Zm3.9-8.8-1.5 4.8h3l-1.5-4.8ZM86 9h2v9h6v2H86V9ZM96 9h2v11h-2V9ZM105 9h2v9h6v2h-8V9ZM126 11h-4V9h10v2h-4v9h-2v-9Z"
                fill="#fff"
              />
            </svg>
          </Link>
          
          {/* Right Navigation */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-white hover:text-gray-200">
              <Globe className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-gray-200">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-gray-200">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" className="text-white text-sm font-medium hover:text-gray-200 hidden sm:flex">
              Log in
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:text-gray-200 md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        {/* Service Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-4">
          <Link href="/flights">
            <Button 
              variant={isActive("/flights") ? "default" : "ghost"} 
              className={isActive("/flights") ? "bg-[#0770E3] text-white" : "bg-transparent hover:bg-white/10 text-white"}
              size="sm"
            >
              <Plane className="mr-2 h-4 w-4" />
              Flights
            </Button>
          </Link>
          <Link href="/hotels">
            <Button 
              variant={isActive("/hotels") ? "default" : "ghost"} 
              className={isActive("/hotels") ? "bg-[#0770E3] text-white" : "bg-transparent hover:bg-white/10 text-white"}
              size="sm"
            >
              <Hotel className="mr-2 h-4 w-4" />
              Hotels
            </Button>
          </Link>
          <Link href="/car-rental">
            <Button 
              variant={isActive("/car-rental") ? "default" : "ghost"} 
              className={isActive("/car-rental") ? "bg-[#0770E3] text-white" : "bg-transparent hover:bg-white/10 text-white"}
              size="sm"
            >
              <Car className="mr-2 h-4 w-4" />
              Car rental
            </Button>
          </Link>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
            <nav className="flex flex-col space-y-2">
              <Link href="/flights">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                >
                  <Plane className="mr-2 h-4 w-4" />
                  Flights
                </Button>
              </Link>
              <Link href="/hotels">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                >
                  <Hotel className="mr-2 h-4 w-4" />
                  Hotels
                </Button>
              </Link>
              <Link href="/car-rental">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                >
                  <Car className="mr-2 h-4 w-4" />
                  Car rental
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
              >
                Log in
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
