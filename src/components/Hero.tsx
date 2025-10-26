import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/wedding-hero.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6 animate-in fade-in duration-1000">
        <h1 className="font-serif text-6xl md:text-8xl font-bold mb-4">
          Talha & Nimrah
        </h1>
        <p className="text-xl md:text-2xl mb-4 font-light">
          Are celebrating their union in marriage
        </p>
        <div className="space-y-2 mb-8">
          <p className="text-2xl md:text-3xl font-serif">June 13th, 2026</p>
          <p className="text-lg md:text-xl">Jones Bay Wharf, Doltone House, Sydney</p>
        </div>
        <Button
          onClick={() => scrollToSection("rsvp")}
          size="lg"
          className="bg-wedding-rose hover:bg-wedding-rose/90 text-white px-8 py-6 text-lg rounded-full"
        >
          RSVP Now
        </Button>
      </div>

      <button
        onClick={() => scrollToSection("countdown")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default Hero;
