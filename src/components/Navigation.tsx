import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    // If not on home page, navigate to home first
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRSVPClick = () => {
    navigate("/rsvp");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-serif font-semibold text-wedding-rose">
            T & N
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Button
              variant="ghost"
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-wedding-rose"
            >
              Home
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("story")}
              className="text-foreground hover:text-wedding-rose"
            >
              Our Story
            </Button>
            <Button
              variant="ghost"
              onClick={handleRSVPClick}
              className="text-foreground hover:text-wedding-rose"
            >
              RSVP
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("accommodation")}
              className="text-foreground hover:text-wedding-rose"
            >
              Accommodation
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
