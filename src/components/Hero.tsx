
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/lovable-uploads/1e460a38-0051-4517-8ec2-eac3c6b74762.png"
          alt="Luxury Yacht"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative text-center text-white space-y-6 max-w-3xl px-4">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight animate-fadeIn">
          Experience Luxury at Sea
        </h1>
        <p className="text-xl md:text-2xl animate-fadeIn opacity-90">
          Discover the world's most exclusive superyachts for charter
        </p>
        <Button
          size="lg"
          className="bg-gold hover:bg-gold-dark text-white transition-colors animate-slideUp"
        >
          Explore Yachts
        </Button>
      </div>
    </div>
  );
}
