import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import nikahOutfit from "@/assets/nikah-outfit.jpg";
import nikahOutfit2 from "@/assets/nikah-outfit-2.jpg";
import nikahOutfit3 from "@/assets/nikah-outfit-3.jpg";
import receptionOutfit from "@/assets/reception-outfit.jpg";
import receptionOutfit2 from "@/assets/reception-outfit-2.jpg";
import mehndiOutfit1 from "@/assets/mehndi-outfit-1.jpg";
import mehndiOutfit2 from "@/assets/mehndi-outfit-2.jpg";
import mehndiOutfit3 from "@/assets/mehndi-outfit-3.jpg";

const events = [
  {
    name: "Nikah / Ceremony",
    date: "June 5th, 2025",
    dressCode: "Formal/Traditional attire. Ladies may wear shalwar kameez, saree, or formal dresses (arms and legs should be covered if you're entering the mosque). Gentlemen may wear kurta pajama or suits.",
    images: [nikahOutfit, nikahOutfit3, nikahOutfit2],
  },
  {
    name: "Mehndi",
    date: "June 6th, 2025",
    dressCode: "Colorful traditional attire encouraged. Ladies: vibrant shalwar kameez, shararas, colorful dresses, or Indo-Western outfits. Gentlemen: kurta pajama or traditional wear.",
    images: [mehndiOutfit1, mehndiOutfit3, mehndiOutfit2],
  },
  {
    name: "Reception",
    date: "June 13th, 2026",
    dressCode: "Black tie optional. Ladies: formal dresses or elegant evening gowns, formal sarees, or lehengas. Gentlemen: suits, tuxedos, or sherwani.",
    images: [receptionOutfit, receptionOutfit2],
  },
];

const DressCode = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#802445' }}>
      <div className="container mx-auto px-6 py-12 pb-48">
        <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="mb-8 text-white hover:text-white/80 hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <h1 className="text-4xl md:text-6xl font-serif text-center mb-4 text-white">
          Dress Code
        </h1>
        <p className="text-center text-white/90 mb-16 max-w-2xl mx-auto text-lg">
          For guests who may not have attended a celebration like this before, we've shared some outfit inspiration to help make getting ready simple and fun.
        </p>

        <div className="max-w-4xl mx-auto space-y-8">
          {events.map((event, index) => (
            <div
              key={index}
              className={`bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/15 transition-all ${event.name === 'Reception' ? 'pb-60 md:pb-80' : ''}`}
            >
              <h2 className="text-3xl font-serif text-white mb-2">
                {event.name}
              </h2>
              <p className="text-white/70 mb-4 text-sm">{event.date}</p>
              <p className="text-white/90 leading-relaxed text-lg mb-6">
                {event.dressCode}
              </p>
              
              {/* Outfit Inspiration Images */}
              {event.images && event.images.length > 0 && (
                <div className={`grid gap-4 ${event.name === 'Mehndi' && event.images.length === 3 ? 'md:grid-cols-3 max-w-4xl' : event.images.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1'} ${(event.name === 'Reception' || event.name === 'Nikah / Ceremony') ? 'max-w-3xl' : event.name !== 'Mehndi' ? 'max-w-md' : ''}`}>
                  {event.images.map((image, imgIndex) => (
                    <div 
                      key={imgIndex} 
                      className={`overflow-hidden rounded-xl ${((event.name === 'Reception' || event.name === 'Nikah / Ceremony') && imgIndex === 1) ? 'md:translate-y-[calc(2rem+3cm)]' : ''}`}
                    >
                      <img 
                        src={image} 
                        alt={`${event.name} outfit inspiration ${imgIndex + 1}`}
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DressCode;