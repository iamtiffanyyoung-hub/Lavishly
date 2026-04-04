
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface LuxuryItemCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  location: string;
  type: "jet" | "yacht" | "car" | "villa";
}

export function LuxuryItemCard({ id, name, image, price, location, type }: LuxuryItemCardProps) {
  const routes = {
    jet: `/jet/${id}`,
    yacht: `/yacht/${id}`,
    car: `/car/${id}`,
    villa: `/villa/${id}`
  };

  return (
    <Card className="overflow-hidden group">
      <div className="relative aspect-[16/9] overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <button className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 hover:bg-white text-gray-700">
          <Star className="h-4 w-4" />
        </button>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        <div className="flex justify-between items-center mb-3">
          <p className="text-gray-500 text-sm">{location}</p>
          <p className="font-medium">${price.toLocaleString()}/day</p>
        </div>
        <Link to={routes[type]}>
          <Button className="w-full bg-black hover:bg-gray-800">View Details</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
