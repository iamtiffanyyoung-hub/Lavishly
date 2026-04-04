import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { DateRange } from "react-day-picker";
import { addDays } from "date-fns";
import { MapPin, Users, Anchor, ArrowLeft, Star, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { superyachts } from "@/data/experiences";

const YachtDetail = () => {
  const { id } = useParams();
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 7),
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const yacht = superyachts.find(y => y.id === id);

  if (!yacht) {
    return (
      <>
        <Navbar />
        <main className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Yacht not found</h1>
            <Link to="/yachts" className="text-blue-500 hover:underline">
              Back to Yachts
            </Link>
          </div>
        </main>
      </>
    );
  }

  const images = yacht.images || [yacht.image];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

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
              <div className="relative">
                <div className="aspect-[16/9] overflow-hidden rounded-lg relative">
                  <img
                    src={images[currentImageIndex]}
                    alt={`${yacht.brand || yacht.title} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                  <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white">
                    <Star className="h-5 w-5" />
                  </button>

                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
                      >
                        <ChevronLeft className="h-6 w-6" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
                      >
                        <ChevronRight className="h-6 w-6" />
                      </button>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex justify-center gap-2 mt-4">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentImageIndex ? 'bg-black' : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {images.length > 1 && (
                  <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                    {images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${
                          index === currentImageIndex ? 'border-black' : 'border-transparent hover:border-gray-300'
                        }`}
                      >
                        <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h1 className="text-3xl font-semibold text-gray-800 mb-4">
                  {yacht.brand || yacht.title}
                </h1>
                <div className="flex flex-wrap gap-4 text-gray-500 mb-6">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    {yacht.location}
                  </div>
                  {yacht.capacity && (
                    <div className="flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      {yacht.capacity} Guests
                    </div>
                  )}
                  {yacht.locationDetail && (
                    <div className="flex items-center">
                      <Anchor className="h-5 w-5 mr-2" />
                      {yacht.locationDetail}
                    </div>
                  )}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {yacht.description || `Experience the ultimate luxury aboard ${yacht.brand || 'a world-class superyacht'} in ${yacht.location}. This exclusive charter offers an unforgettable voyage with world-class amenities and impeccable service.`}
                </p>
              </div>
            </div>
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-gray-500">from</p>
                    <p className="text-3xl font-semibold text-gray-800">
                      ${(yacht.pricePerWeek || yacht.price).toLocaleString()}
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
                                <h3 className="font-semibold">{yacht.brand || yacht.title}</h3>
                                <p className="text-sm text-gray-500">
                                  {yacht.location}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold">
                                  ${(yacht.pricePerWeek || yacht.price).toLocaleString()}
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
                              <p>Up to {yacht.capacity || 12} guests</p>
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
