import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { Star, Share2, MessageCircle, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";

const titleClass = "font-gotham font-medium text-[20px] leading-[22px]";
const titleColor = "";
const contentClass = "font-gotham font-normal text-white text-[15px]";
const quoteClass = "font-gotham font-normal italic text-white text-[12px] leading-[19px]";
const orangeTitle = "text-[rgb(246,95,61)]";

const Landing = () => {
  const navigate = useNavigate();

  const handleDownloadApp = () => {
    sessionStorage.setItem("browsingSession", "true");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#33363d] text-white">
      <Navbar />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-[#33363d] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/video/ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="relative text-center space-y-6 max-w-3xl px-4 sm:px-8 z-20 w-full">
          <h1 className={`font-gotham font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight ${orangeTitle} break-words flex items-center justify-center`}>
            <span className="typing">LUXURY, REDEFINED</span>
            <span className="ml-1 typing-cursor"></span>
          </h1>
          <div className="space-y-4">
            <p className={`font-gotham font-thin text-white text-base sm:text-lg md:text-[15px] lg:text-[15px] leading-snug break-words whitespace-normal animate-fade-in`}>THE ULTIMATE LUXURY RENTAL PLATFORM FOR CO-CHARTERING SUPERYACHTS, PRIVATE JETS, SUPERCARS, AND LUXURY EXPERIENCES — SEAMLESSLY AND BORDERLESSLY WITH CRYPTO.</p>
          </div>
          <Button 
            onClick={handleDownloadApp}
            className="bg-gradient-to-r from-[#ff8551] via-[#ff5e62] to-[#ff306e] hover:brightness-110 text-white px-8 py-6 text-lg border-0 shadow-none"
          >
            LIVE DEMO
          </Button>
        </div>
      </section>

      {/* Unique Value Proposition */}
      <section className="py-20 px-4" style={{background: 'linear-gradient(90deg, #ff8551 0%, #ff306e 100%)'}}>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-12 text-center">WHY LAVISHLY?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {[
              "Pay instantly with stablecoins, Bitcoin, or Ethereum",
              "Co-charter experiences with trusted members",
              "Social-share platform with verified community",
              "Curated experiences from Monaco to Miami",
              "Premium support & concierge services",
              "Global access to exclusive luxury experiences"
            ].map((point, index, arr) => (
              <div key={index} className="p-6 bg-white/10 rounded-lg flex items-center justify-center min-w-[320px] max-w-[400px] w-full">
                <p className="font-gotham font-thin text-white text-[20px] leading-normal text-center">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section className="py-20 px-4 bg-[#33363d]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-12 text-center">CHARTER, RENT, SHARE</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
            {[
              { title: "Superyachts", image: "/lovable-uploads/1e460a38-0051-4517-8ec2-eac3c6b74762.png" },
              { title: "Private Jets", image: "/lovable-uploads/d71e8243-2d69-4f47-97ac-d3116a6571a2.png" },
              { title: "Luxury Cars", image: "/lovable-uploads/ae3062db-20b8-4e81-bd9a-f7e67c0257a5.png" },
              { title: "Villas", image: "/charterrent/villa.jpg", comingSoon: true }
            ].map((category, index) => (
              <div key={index} className="relative group flex flex-col items-center justify-center">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black/40 rounded-lg group-hover:bg-black/60 transition-all flex flex-col items-center justify-end">
                  <div className="p-4 w-full text-center max-w-full">
                    <h3 className="font-gotham text-white text-[22px] md:text-[24px] tracking-[.12em] uppercase leading-[1.1] mb-2 text-center break-words max-w-full overflow-hidden whitespace-normal">
                      {category.title}
                    </h3>
                    {category.comingSoon ? (
                      <p className="font-gotham font-thin text-white text-[16px] md:text-[18px] leading-normal text-center break-words max-w-full overflow-hidden whitespace-normal">COMING SOON</p>
                    ) : (
                      <Button
                        className="bg-gradient-to-r from-[#ff8551] via-[#ff5e62] to-[#ff306e] hover:brightness-110 text-white px-4 py-2 text-[15px] border-0 shadow-none mx-auto w-full max-w-[180px]"
                        onClick={handleDownloadApp}
                      >
                        Discover More
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webapp Demo */}
      <section className="py-20 px-4" style={{background: 'linear-gradient(90deg, #ff8551 0%, #ff306e 100%)'}}>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-12 text-center">EXPLORE OUR DESTINATIONS</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
            {[
              { name: "Monaco", file: "Monaco.jpg" },
              { name: "St. Tropez", file: "St Tropez.jpg" },
              { name: "Costa Smeralda", file: "Costa Smeralda.jpg" },
              { name: "Mykonos", file: "Mykonos.jpg" },
              { name: "St. Barths", file: "Stbaths .jpg" },
              { name: "St. Moritz", file: "stmoritz.jpg" },
              { name: "Miami", file: "Miami.jpg" },
              { name: "New York", file: "NewYork.jpg" },
              { name: "Los Angeles", file: "losangeles.jpg" },
              { name: "Dubai", file: "Dubai.jpg" },
            ].map((city, index) => (
              <div key={index} className="aspect-square rounded-lg relative overflow-hidden group cursor-pointer">
                <img
                  src={`/cities/${city.file}`}
                  alt={city.name}
                  className="absolute inset-0 w-full h-full object-cover z-0"
                />
                <div className="absolute inset-0 bg-black/50 z-10" />
                <div className="relative z-20 flex items-center justify-center h-full">
                  <p className="font-gotham font-thin text-white text-[20px] leading-normal text-center px-2">
                    {city.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crypto Payments */}
      <section className="py-20 px-4 bg-[#33363d]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-12 text-center">CRYPTO-FRIENDLY. BORDERLESS. INSTANT. SEAMLESS.</h2>
          <div className="mt-12">
            <p className="font-gotham font-thin text-white text-[20px] leading-normal text-center">
              No wire delays. Lavishly enables fast, secure payments in stablecoins and Bitcoin — bringing a new era of accessibility to luxury chartering.
            </p>
          </div>
        </div>
      </section>

      {/* App Features */}
      <section className="py-20 px-4" style={{background: 'linear-gradient(90deg, #ff8551 0%, #ff306e 100%)'}}>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-12 text-center">DESIGNED FOR THE DISCERNING</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
            {[
              { icon: <Star className="h-8 w-8" />, title: "One-tap booking", description: "Book instantly with verified partners" },
              { icon: <Users className="h-8 w-8" />, title: "Co-chartering", description: "Share experiences with friends or community" },
              { icon: <Share2 className="h-8 w-8" />, title: "Social sharing", description: "Share your luxury experiences" },
              { icon: <MessageCircle className="h-8 w-8" />, title: "Premium support", description: "24/7 concierge chat & support" }
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-white/5 rounded-lg flex flex-col items-center justify-center">
                <div className="mb-4 text-[rgb(246,95,61)]">{feature.icon}</div>
                <h3 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-2 text-center">{feature.title}</h3>
                <p className="font-gotham font-thin text-white text-[20px] leading-normal text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social & Community */}
      {/* Removed section: SHARE THE LAVISH LIFE */}

      {/* Testimonials */}
      <section className="py-20 px-4" style={{background: 'linear-gradient(90deg, #ff8551 0%, #ff306e 100%)'}}>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-12 text-center">TRUSTED BY THE WORLD'S MOST REFINED TRAVELERS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
            {[
              { quote: "Booking a yacht with USDC from my phone? Game-changer.", name: "Tony, Switzerland" },
              { quote: "I've found co-charter partners and unforgettable experiences — all on Lavishly.", name: "Tiffany, New York" },
              { quote: "Luxury travel just got a Web3 upgrade.", name: "Simon, Sydney" }
            ].map((testimonial, index) => (
              <div key={index} className="p-6 bg-white/5 rounded-lg flex flex-col items-center justify-center">
                <p className="font-gotham italic text-white text-[18px] leading-normal text-center mb-4">&ldquo;{testimonial.quote}&rdquo;</p>
                <span className="font-gotham font-thin text-white text-[16px] mt-2">{testimonial.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Mentions */}
      {/* Removed section: AS FEATURED IN */}

      {/* Final CTA */}
      <section className="relative py-20 px-4 bg-[#33363d]">
        <div className="absolute inset-0">
          <img
            src="/lovable-uploads/1e460a38-0051-4517-8ec2-eac3c6b74762.png"
            alt="Luxury Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-12 text-center">READY TO RENT THE EXTRAORDINARY?</h2>
          <div className="mt-12">
            <p className="font-gotham font-thin text-white text-[20px] leading-normal text-center">
              Book. Charter. Share. All from one seamless platform — powered by crypto and designed for your lifestyle.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-12">
            <Button 
              onClick={handleDownloadApp}
              className="bg-gradient-to-r from-[#ff8551] via-[#ff5e62] to-[#ff306e] hover:brightness-110 text-white px-8 py-6 text-lg border-0 shadow-none"
            >
              LIVE DEMO
            </Button>
          </div>
        </div>
      </section>

      {/* As Featured In Section */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-gotham text-white text-[32px] tracking-[.15em] uppercase leading-[1.1] mb-6 text-center">AS FEATURED IN</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center justify-center max-w-4xl mx-auto">
            {[
              "photo_2025-05-14_02-08-45.jpg",
              "photo_2025-05-14_02-08-52.jpg",
              "photo_2025-05-14_02-08-59.jpg",
              "photo_2025-05-14_02-10-50.jpg",
              "photo_2025-05-14_02-10-58.jpg",
              "photo_2025-05-14_02-11-39.jpg",
              "photo_2025-05-14_02-13-17.jpg",
              "photo_2025-05-14_02-06-25.jpg",
            ].map((filename, i) => (
              <div key={i} className="flex items-center justify-center p-2">
                <img
                  src={`/complogo/${filename}`}
                  alt={`Featured logo ${i+1}`}
                  className="max-h-12 w-auto object-contain grayscale"
                  style={{maxWidth: '120px'}}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white font-gotham pt-12 pb-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 border-b border-white/10 pb-8">
          <div className="flex-1 min-w-[140px] mb-8 md:mb-0">
            <h4 className="font-gotham text-white text-[18px] mb-4 tracking-wider uppercase">Experiences</h4>
            <ul className="space-y-2">
              {['Superyachts', 'Private Jets', 'Luxury Cars', 'Villas'].map((item) => (
                <li key={item}>
                  <a href="/landing" className="hover:underline text-white text-[15px] font-thin">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 min-w-[140px] mb-8 md:mb-0">
            <h4 className="font-gotham text-white text-[18px] mb-4 tracking-wider uppercase">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Careers', 'Press', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="/landing" className="hover:underline text-white text-[15px] font-thin">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 min-w-[140px]">
            <h4 className="font-gotham text-white text-[18px] mb-4 tracking-wider uppercase">Legal</h4>
            <ul className="space-y-2">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <a href="/landing" className="hover:underline text-white text-[15px] font-thin">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-6 text-[14px]">
          <span className="mb-4 md:mb-0">© 2025 Lavishly. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/lavishly.app" aria-label="Instagram" className="hover:text-[#f25d45]" target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://www.linkedin.com/company/lavishly-app/about/" aria-label="LinkedIn" className="hover:text-[#f25d45]" target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing; 