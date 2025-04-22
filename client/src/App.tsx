import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Flights from "@/pages/Flights";
import FlightResults from "@/pages/FlightResults";
import Hotels from "@/pages/Hotels";
import CarRental from "@/pages/CarRental";
import ExploreEverywhere from "@/pages/ExploreEverywhere";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/flights" component={Flights} />
      <Route path="/flights/results" component={FlightResults} />
      <Route path="/hotels" component={Hotels} />
      <Route path="/car-rental" component={CarRental} />
      <Route path="/explore-everywhere" component={ExploreEverywhere} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
