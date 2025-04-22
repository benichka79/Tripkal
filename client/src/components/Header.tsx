import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { 
  Plane, 
  Heart, 
  User, 
  Menu,
  LogOut,
  Settings,
  UserCircle 
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className }) => {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logoutMutation } = useAuth();

  const isActive = (path: string) => location === path;
  
  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className={`bg-[#002A3A] text-white ${className}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <svg className="h-10" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="14" fill="#0770E3" />
              <path
                d="M16 6c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10S21.523 6 16 6zm4 15l-4-4-4 4-2-2 4-4-4-4 2-2 4 4 4-4 2 2-4 4 4 4-2 2z"
                fill="#fff"
              />
            </svg>
            <span className="text-white text-xl font-bold ml-2">Tripkal</span>
          </Link>
          
          {/* Right Navigation */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-white hover:text-gray-200">
              <Heart className="h-5 w-5" />
            </Button>
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative w-8 h-8 rounded-full">
                    <Avatar className="w-8 h-8 border border-white/20">
                      <AvatarFallback className="text-sm bg-blue-600 text-white">
                        {user.username.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem disabled className="flex flex-col items-start pt-2 pb-3">
                    <span className="font-medium">{user.username}</span>
                    <span className="text-sm text-muted-foreground">{user.email}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer" onClick={() => setLocation('/account')}>
                    <UserCircle className="mr-2 h-4 w-4" />
                    <span>My Account</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" onClick={() => setLocation('/bookings')}>
                    <Plane className="mr-2 h-4 w-4" />
                    <span>My Bookings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" onClick={() => setLocation('/settings')}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer text-red-500 focus:text-red-500" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link href="/auth">
                  <Button variant="ghost" size="icon" className="text-white hover:text-gray-200">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button variant="ghost" className="text-white text-sm font-medium hover:text-gray-200 hidden sm:flex">
                    Log in
                  </Button>
                </Link>
              </>
            )}
            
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

              {user ? (
                <>
                  <Button 
                    variant="ghost"
                    className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setLocation('/account');
                    }}
                  >
                    <UserCircle className="mr-2 h-4 w-4" />
                    My Account
                  </Button>
                  
                  <Button 
                    variant="ghost"
                    className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setLocation('/bookings');
                    }}
                  >
                    <Plane className="mr-2 h-4 w-4" />
                    My Bookings
                  </Button>
                  
                  <Button 
                    variant="ghost"
                    className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </Button>
                </>
              ) : (
                <Link href="/auth">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start bg-transparent hover:bg-white/10 text-white"
                  >
                    <User className="mr-2 h-4 w-4" />
                    Log in
                  </Button>
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
