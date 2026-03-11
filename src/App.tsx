import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./pages/Index";
import Landing from "./pages/Landing";
import Jets from "./pages/Jets";
import Yachts from "./pages/Yachts";
import Cars from "./pages/Cars";
import JetDetail from "./pages/JetDetail";
import YachtDetail from "./pages/YachtDetail";
import CarDetail from "./pages/CarDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppWrapper = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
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
          <Route path="/jet/:id" element={<JetDetail />} />
          <Route path="/yacht/:id" element={<YachtDetail />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default AppWrapper;
