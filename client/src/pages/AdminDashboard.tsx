import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Users, Plane, Building, Car, BarChart3, Settings, LogOut } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useQuery } from '@tanstack/react-query';
import { Destination, Flight, Hotel } from '@shared/schema';

export default function AdminDashboard() {
  const { user, logoutMutation } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Redirect if not logged in or not an admin
    if (!user) {
      setLocation('/auth');
    } else if (!user.isAdmin) {
      setLocation('/');
    }
  }, [user, setLocation]);

  const { data: destinations } = useQuery<Destination[]>({
    queryKey: ['/api/destinations'],
    queryFn: async () => {
      return await apiRequest<Destination[]>('/api/destinations');
    },
  });

  const { data: flights } = useQuery<Flight[]>({
    queryKey: ['/api/flights'],
    queryFn: async () => {
      return await apiRequest<Flight[]>('/api/flights');
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        setLocation('/auth');
      }
    });
  };

  if (!user || !user.isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Alert className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>
            You need administrator privileges to access this page.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.username}</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Navigation</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="flex flex-col space-y-1">
                <Button
                  variant={activeTab === 'overview' ? 'default' : 'ghost'}
                  className="justify-start"
                  onClick={() => setActiveTab('overview')}
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Overview
                </Button>
                <Button
                  variant={activeTab === 'users' ? 'default' : 'ghost'}
                  className="justify-start"
                  onClick={() => setActiveTab('users')}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Users
                </Button>
                <Button
                  variant={activeTab === 'flights' ? 'default' : 'ghost'}
                  className="justify-start"
                  onClick={() => setActiveTab('flights')}
                >
                  <Plane className="mr-2 h-4 w-4" />
                  Flights
                </Button>
                <Button
                  variant={activeTab === 'destinations' ? 'default' : 'ghost'}
                  className="justify-start"
                  onClick={() => setActiveTab('destinations')}
                >
                  <Building className="mr-2 h-4 w-4" />
                  Destinations
                </Button>
                <Button
                  variant={activeTab === 'settings' ? 'default' : 'ghost'}
                  className="justify-start"
                  onClick={() => setActiveTab('settings')}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </nav>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          {activeTab === 'overview' && (
            <Card>
              <CardHeader>
                <CardTitle>Dashboard Overview</CardTitle>
                <CardDescription>Key metrics and statistics for your flight search platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Total Destinations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{destinations?.length || 0}</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Total Flights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{flights?.length || 0}</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        API Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm flex items-center">
                        <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                        Amadeus API: Operational
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-6">
                  <h3 className="font-medium mb-2">Recent Activity</h3>
                  <div className="text-sm text-muted-foreground">
                    <p>No recent activity to display.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'users' && (
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage users and permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">This section is under development. You'll be able to manage users soon.</p>
              </CardContent>
            </Card>
          )}

          {activeTab === 'flights' && (
            <Card>
              <CardHeader>
                <CardTitle>Flight Management</CardTitle>
                <CardDescription>Manage flight data and cache</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Flight management functionality will be added in the next update.</p>
              </CardContent>
            </Card>
          )}

          {activeTab === 'destinations' && (
            <Card>
              <CardHeader>
                <CardTitle>Destinations</CardTitle>
                <CardDescription>Manage featured destinations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {destinations && destinations.length > 0 ? (
                    destinations.map((destination) => (
                      <div key={destination.id} className="flex items-center justify-between p-2 border rounded-md">
                        <div>
                          <p className="font-medium">{destination.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {destination.country} ({destination.airportCode})
                          </p>
                        </div>
                        <Button variant="outline" size="sm">Edit</Button>
                      </div>
                    ))
                  ) : (
                    <p>No destinations found.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'settings' && (
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Configure application settings</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Settings options will be added soon.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}