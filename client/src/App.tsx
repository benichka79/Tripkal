import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Flights from "@/pages/Flights";
import FlightResults from "@/pages/FlightResults";
import Booking from "@/pages/Booking";
import BookingSummary from "@/pages/BookingSummary";
import Hotels from "@/pages/Hotels";
import CarRental from "@/pages/CarRental";
import AuthPage from "@/pages/auth-page";
import AdminDashboard from "@/pages/AdminDashboard";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/flights" component={Flights} />
      <Route path="/flights/results" component={FlightResults} />
      <Route path="/booking" component={Booking} />
      <Route path="/booking/summary" component={BookingSummary} />
      <Route path="/hotels" component={Hotels} />
      <Route path="/car-rental" component={CarRental} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
