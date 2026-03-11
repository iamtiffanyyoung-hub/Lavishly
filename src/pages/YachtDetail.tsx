
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { DateRange } from "react-day-picker";
import { addDays } from "date-fns";
import { MapPin, Users, Anchor, ArrowLeft, Star } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// This would normally come from a database or API
const yachtDetail = {
  id: "azzam",
  name: "Azzam",
  image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
  images: [
    "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1000"
  ],
  price: 75000,
  location: "Monaco",
  capacity: 36,
  length: "180",
  description: "Azzam is the largest private motor yacht in the world, with a length of 180 metres. The yacht was built by German shipyard Lürssen Yachts and was delivered on 9 October 2013. With a beam of 20.8 metres and a draft of 4.3 metres, she has space for every luxury imaginable."
};

const YachtDetail = () => {
  const { id } = useParams();
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 7),
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  // In a real app, we would fetch the yacht details based on the ID
  const yacht = yachtDetail;

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Link
              to="/yachts"
              className="inline-flex items-center text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Yachts
            </Link>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="aspect-[16/9] overflow-hidden rounded-lg relative">
                <img
                  src={yacht.image}
                  alt={yacht.name}
                  className="w-full h-full object-cover"
                />
                <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white">
                  <Star className="h-5 w-5" />
                </button>
              </div>
              <div>
                <h1 className="text-3xl font-semibold text-gray-800 mb-4">
                  {yacht.name}
                </h1>
                <div className="flex flex-wrap gap-4 text-gray-500 mb-6">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    {yacht.location}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    {yacht.capacity} Guests
                  </div>
                  <div className="flex items-center">
                    <Anchor className="h-5 w-5 mr-2" />
                    {yacht.length}m Length
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {yacht.description}
                </p>
              </div>
            </div>
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-gray-500">from</p>
                    <p className="text-3xl font-semibold text-gray-800">
                      ${yacht.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500">per week</p>
                  </div>
                  <div className="space-y-4">
                    <Calendar
                      mode="range"
                      selected={dateRange}
                      onSelect={setDateRange}
                      numberOfMonths={2}
                      className="rounded-md border"
                    />
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button className="w-full bg-black hover:bg-gray-800 text-white">
                          Request to Book
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="bottom" className="h-[90vh]">
                        <SheetHeader>
                          <SheetTitle>
                            {bookingConfirmed ? "Booking Confirmed!" : "Booking Request"}
                          </SheetTitle>
                          <SheetDescription>
                            {bookingConfirmed 
                              ? "Your booking has been confirmed. Please proceed with payment or manage your booking."
                              : "Please review your booking details"}
                          </SheetDescription>
                        </SheetHeader>
                        <div className="py-6">
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <h3 className="font-semibold">{yacht.name}</h3>
                                <p className="text-sm text-gray-500">
                                  {yacht.location}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">
                                  ${yacht.price.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-500">per week</p>
                              </div>
                            </div>
                            <div className="border-t pt-4">
                              <h4 className="font-semibold mb-2">Dates</h4>
                              <p>
                                {dateRange?.from?.toLocaleDateString()} -{" "}
                                {dateRange?.to?.toLocaleDateString()}
                              </p>
                            </div>
                            <div className="border-t pt-4">
                              <h4 className="font-semibold mb-2">Guests</h4>
                              <p>Up to {yacht.capacity} guests</p>
                            </div>
                            {bookingConfirmed ? (
                              <div className="space-y-3">
                                {showPayment ? (
                                  <div className="space-y-4">
                                    <Input type="text" placeholder="Card Number" />
                                    <div className="grid grid-cols-3 gap-4">
                                      <Input type="text" placeholder="MM/YY" />
                                      <Input type="text" placeholder="CVC" />
                                      <Input type="text" placeholder="ZIP" />
                                    </div>
                                    <Button className="w-full bg-black hover:bg-gray-800 text-white">
                                      Pay Now
                                    </Button>
                                  </div>
                                ) : (
                                  <>
                                    <Button 
                                      className="w-full bg-black hover:bg-gray-800 text-white"
                                      onClick={() => setShowPayment(true)}
                                    >
                                      Proceed to Payment
                                    </Button>
                                    <Button 
                                      variant="outline" 
                                      className="w-full"
                                      onClick={() => {
                                        setBookingConfirmed(false);
                                        setShowPayment(false);
                                      }}
                                    >
                                      Cancel Booking
                                    </Button>
                                  </>
                                )}
                              </div>
                            ) : (
                              <Button 
                                className="w-full bg-black hover:bg-gray-800 text-white"
                                onClick={() => setBookingConfirmed(true)}
                              >
                                Confirm Booking
                              </Button>
                            )}
                          </div>
                        </div>
                      </SheetContent>
                    </Sheet>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default YachtDetail;
