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
              <circle cx="16" cy="16" r="12" fill="#0770E3" />
              <path
                d="M16 6c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10S21.523 6 16 6zm4 15l-4-4-4 4-2-2 4-4-4-4 2-2 4 4 4-4 2 2-4 4 4 4-2 2z"
                fill="#fff"
              />
              <path
                d="M35 10h10v1.5h-4v8h-2v-8h-4V10z"
                fill="#fff"
              />
              <path 
                d="M49 10h2v9.5h-2V10z"
                fill="#fff"
              />
              <path
                d="M57 10h2v9.5h-2V10z"
                fill="#fff"
              />
              <path
                d="M63.5 10h6v1.5h-2v8h-2v-8h-2V10z"
                fill="#fff"
              />
              <path
                d="M73 10h2v9.5h-2V10z"
                fill="#fff"
              />
              <path
                d="M79 10h2l2.5 6 2.5-6h2l-3.5 9.5h-2L79 10z"
                fill="#fff"
              />
              <path
                d="M93 10h8v1.5h-6v2h5v1.5h-5v2.5h6v1.5h-8V10z"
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
          <Link href="/explore-everywhere">
            <Button 
              variant={isActive("/explore-everywhere") ? "default" : "ghost"} 
              className={isActive("/explore-everywhere") ? "bg-[#0770E3] text-white" : "bg-transparent hover:bg-white/10 text-white"}
              size="sm"
            >
              <Globe className="mr-2 h-4 w-4" />
              Explore Everywhere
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
              <Link href="/explore-everywhere">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                >
                  <Globe className="mr-2 h-4 w-4" />
                  Explore Everywhere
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
