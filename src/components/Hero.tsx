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
      className="relative min-h-screen flex items-end justify-center overflow-hidden pb-32"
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
        <p className="text-3xl md:text-4xl mb-6 font-light">
          ﷽
        </p>
        <div className="mb-8">
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-2 tracking-tight">
            Nimrah
          </h1>
          <p className="text-sm md:text-base mb-6 font-light opacity-90">
            Daughter of Farhana and Shahul Mujahid
          </p>
          <p className="text-4xl md:text-5xl font-serif mb-6">&</p>
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-2 tracking-tight">
            Talha
          </h1>
          <p className="text-sm md:text-base mb-8 font-light opacity-90">
            Son of Attiya and Mohammad Hussain
          </p>
        </div>
        <p className="text-xl md:text-2xl mb-8 font-light">
          Invite you to share in the celebration of their wedding
        </p>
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
