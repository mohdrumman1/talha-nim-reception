import { Calendar, Clock, MapPin } from "lucide-react";
import nikahCalligraphy from "@/assets/nikah-calligraphy.jpg";

const events = [
  {
    name: "Nikah / Ceremony",
    date: "June 5th, 2025",
    time: "TBA",
    venue: "TBA",
    description: "Witness our sacred union as we exchange vows in an intimate ceremony",
  },
  {
    name: "Mehndi",
    date: "June 6th, 2025",
    time: "6:00 PM",
    venue: "Ravella\n48 Watt Street Newcastle NSW 2300",
    description: "Join us for a beautiful evening of traditional mehndi ceremony with music and celebration",
  },
  {
    name: "Reception",
    date: "June 13th, 2026",
    time: "7:00 PM",
    venue: "Jones Bay Wharf, Doltone House\nLevel 3/26-32 Pirrama Road, Pyrmont, NSW 2009",
    description: "Celebrate with us through dinner, dancing, and joyous festivities",
  },
];

const Timeline = () => {
  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-4 text-wedding-text">
          Our Celebration Journey
        </h2>
        <p className="text-center text-wedding-text-light mb-16 max-w-2xl mx-auto">
          Join us for multiple events as we celebrate our union with family and friends
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-wedding-rose/20"></div>

            {events.map((event, index) => (
              <div
                key={index}
                className={`relative mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:text-right"
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2 w-4 h-4 rounded-full bg-wedding-rose border-4 border-white shadow-lg"></div>

                {/* Event card */}
                <div
                  className={`rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                  style={{ backgroundColor: '#802445' }}
                >
                  <div className={`${index === 0 ? "md:grid md:grid-cols-2 md:gap-6 md:items-start" : ""}`}>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-serif text-white mb-4">
                        {event.name}
                      </h3>

                      <div className={`space-y-3 ${index % 2 === 0 ? "" : "md:flex md:flex-col md:items-end"}`}>
                        <div className={`flex items-center gap-2 text-white ${index === 1 ? "flex-row-reverse justify-end" : ""}`}>
                          <Calendar className="w-5 h-5 text-white flex-shrink-0" />
                          <span className="font-medium">{event.date}</span>
                        </div>

                        <div className={`flex items-center gap-2 text-white ${index === 1 ? "flex-row-reverse justify-end" : ""}`}>
                          <Clock className="w-5 h-5 text-white flex-shrink-0" />
                          <span className="font-medium">{event.time}</span>
                        </div>

                        <div className={`flex items-start gap-2 text-white ${index === 1 ? "flex-row-reverse justify-end" : ""}`}>
                          <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                          <span className={`font-medium whitespace-pre-line ${index === 1 ? "text-right" : ""}`}>{event.venue}</span>
                        </div>
                      </div>

                      <p className="mt-4 text-white/90 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                    
                    {index === 0 && (
                      <div className="hidden md:flex flex-col items-center justify-center mt-6 md:mt-0">
                        <div className="w-48 h-48 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: '#802445' }}>
                          <img 
                            src={nikahCalligraphy} 
                            alt="Nikah Calligraphy" 
                            className="w-40 h-40 object-contain"
                          />
                        </div>
                        <p className="text-white/90 text-center italic text-sm">
                          "From my sunnah is al-Nikah"
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
