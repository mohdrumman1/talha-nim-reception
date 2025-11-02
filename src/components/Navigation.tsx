import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    scrollToSection("rsvp");
    setMobileMenuOpen(false);
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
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
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate("/dress-code")}
              className="text-wedding-text hover:text-wedding-rose transition-colors"
            >
              Dress Code
            </button>
            <button
              onClick={() => navigate("/photos")}
              className="text-wedding-text hover:text-wedding-rose transition-colors"
            >
              Photos
            </button>
            <Button
              onClick={handleRSVPClick}
              className="bg-wedding-rose hover:bg-wedding-rose/90"
            >
              RSVP
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-wedding-rose" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-8">
                <button
                  onClick={() => handleNavClick("/dress-code")}
                  className="text-lg text-wedding-text hover:text-wedding-rose transition-colors text-left"
                >
                  Dress Code
                </button>
                <button
                  onClick={() => handleNavClick("/photos")}
                  className="text-lg text-wedding-text hover:text-wedding-rose transition-colors text-left"
                >
                  Photos
                </button>
                <Button
                  onClick={handleRSVPClick}
                  className="bg-wedding-rose hover:bg-wedding-rose/90"
                >
                  RSVP
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
