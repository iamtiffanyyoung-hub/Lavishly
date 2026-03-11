
import { Link } from "react-router-dom";
import { Yacht } from "@/data/yachts";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface YachtCardProps {
  yacht: Yacht;
}

export function YachtCard({ yacht }: YachtCardProps) {
  return (
    <Link to={`/yacht/${yacht.id}`}>
      <Card className="group overflow-hidden rounded-xl bg-transparent border-none shadow-none">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <img
            src={yacht.images[0]}
            alt={yacht.name}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/60" />
          <button className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
            <Star className="h-5 w-5 text-white" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="text-xl font-semibold mb-1">
              {yacht.name}
            </h3>
            <p className="text-sm text-white/90">{yacht.location}</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
