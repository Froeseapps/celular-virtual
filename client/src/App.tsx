import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PhoneFrame } from "@/components/PhoneFrame";

import Home from "@/pages/Home";
import SimManager from "@/pages/SimManager";
import Messages from "@/pages/Messages";
import Settings from "@/pages/Settings";
import Browser from "@/pages/Browser";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <PhoneFrame>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/sims" component={SimManager} />
        <Route path="/messages" component={Messages} />
        <Route path="/settings" component={Settings} />
        <Route path="/browser" component={Browser} />
        <Route component={NotFound} />
      </Switch>
    </PhoneFrame>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
