
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { DateRange } from "react-day-picker";
import { addDays } from "date-fns";
import { MapPin, Gauge, Clock, ArrowLeft, Star } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// This would normally come from a database or API
const carDetail = {
  id: "bugatti-chiron",
  name: "Bugatti Chiron",
  image: "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?auto=format&fit=crop&q=80&w=1000",
  images: [
    "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1600712242805-5f78671b24da?auto=format&fit=crop&q=80&w=1000"
  ],
  price: 15000,
  location: "Dubai",
  topSpeed: "420 km/h",
  acceleration: "0-100 km/h in 2.4s",
  description: "The Bugatti Chiron is the fastest, most powerful, and exclusive production super sports car in Bugatti's history. Its sophisticated design, innovative technology, and iconic, performance-oriented form make it a unique masterpiece of art, form and technique, that pushes boundaries beyond imagination."
};

const CarDetail = () => {
  const { id } = useParams();
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 3),
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  // In a real app, we would fetch the car details based on the ID
  const car = carDetail;

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Link
              to="/cars"
              className="inline-flex items-center text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Cars
            </Link>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="aspect-[16/9] overflow-hidden rounded-lg relative">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
                <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white">
                  <Star className="h-5 w-5" />
                </button>
              </div>
              <div>
                <h1 className="text-3xl font-semibold text-gray-800 mb-4">
                  {car.name}
                </h1>
                <div className="flex flex-wrap gap-4 text-gray-500 mb-6">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    {car.location}
                  </div>
                  <div className="flex items-center">
                    <Gauge className="h-5 w-5 mr-2" />
                    {car.topSpeed}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    {car.acceleration}
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {car.description}
                </p>
              </div>
            </div>
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-gray-500">from</p>
                    <p className="text-3xl font-semibold text-gray-800">
                      ${car.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500">per day</p>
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
                                <h3 className="font-semibold">{car.name}</h3>
                                <p className="text-sm text-gray-500">
                                  {car.location}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">
                                  ${car.price.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-500">per day</p>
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
                              <h4 className="font-semibold mb-2">Requirements</h4>
                              <p>Valid international driving license required</p>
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

export default CarDetail;
