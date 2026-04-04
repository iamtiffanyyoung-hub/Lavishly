import { Toaster } from "@/components/ui/toaster";
import { FilterProvider } from "@/context/FilterContext";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./pages/Index";
import Landing from "./pages/Landing";
import Jets from "./pages/Jets";
import Yachts from "./pages/Yachts";
import Cars from "./pages/Cars";
import Villas from "./pages/Villas";
import Helicopters from "./pages/Helicopters";
import Events from "./pages/Events";
import Dining from "./pages/Dining";
import Nightlife from "./pages/Nightlife";
import Fashion from "./pages/Fashion";
import Browse from "./pages/Browse";
import JetDetail from "./pages/JetDetail";
import YachtDetail from "./pages/YachtDetail";
import CarDetail from "./pages/CarDetail";
import VillaDetail from "./pages/VillaDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppWrapper = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <FilterProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/app" element={<App />} />
          <Route path="/jets" element={<Jets />} />
          <Route path="/yachts" element={<Yachts />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/villas" element={<Villas />} />
          <Route path="/helicopters" element={<Helicopters />} />
          <Route path="/events" element={<Events />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/nightlife" element={<Nightlife />} />
          <Route path="/fashion" element={<Fashion />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/jet/:id" element={<JetDetail />} />
          <Route path="/yacht/:id" element={<YachtDetail />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="/villa/:id" element={<VillaDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </FilterProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default AppWrapper;
