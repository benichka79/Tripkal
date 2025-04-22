import React, { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { useSearchAirports, type Airport, type AirportResponse } from '@/hooks/use-flight-api';

interface AirportInputProps {
  label: string;
  value: string;
  onChange: (value: string, code: string) => void;
  placeholder?: string;
  className?: string;
}

const AirportInput: React.FC<AirportInputProps> = ({ 
  label, 
  value, 
  onChange, 
  placeholder = "Enter city or airport", 
  className = "" 
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: airportResults, isLoading, error } = useSearchAirports(searchKeyword);

  // Set input value on initial load if there's a value
  useEffect(() => {
    if (value && !inputValue) {
      setInputValue(value);
    }
  }, [value]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    if (newValue.length >= 2) {
      setShowSuggestions(true);
      setSearchKeyword(newValue);
    } else {
      setShowSuggestions(false);
      setSearchKeyword(null);
    }
  };

  const handleSelectAirport = (airport: Airport) => {
    setInputValue(airport.detailedName);
    onChange(airport.detailedName, airport.iataCode);
    setShowSuggestions(false);
  };

  return (
    <div className={`relative ${className}`}>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <Input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder}
        onFocus={() => inputValue.length >= 2 && setShowSuggestions(true)}
      />
      
      {showSuggestions && (
        <div 
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white rounded-md shadow-lg max-h-60 overflow-auto"
        >
          {isLoading ? (
            <div className="p-2 text-sm text-gray-500">Loading airports...</div>
          ) : airportResults && airportResults.data && airportResults.data.length > 0 ? (
            <ul>
              {airportResults.data.map((airport: Airport) => (
                <li 
                  key={airport.id}
                  className="p-2 hover:bg-gray-100 cursor-pointer text-sm"
                  onClick={() => handleSelectAirport(airport)}
                >
                  <div className="font-medium">{airport.name} ({airport.iataCode})</div>
                  <div className="text-xs text-gray-500">
                    {airport.address.cityName}, {airport.address.countryName}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-2 text-sm text-gray-500">No airports found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default AirportInput;