import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink } from "lucide-react";

const Accommodation = () => {
  const hotels = [
    {
      name: "Four Seasons Hotel Sydney",
      description: "Luxury hotel with harbour views, spa, and fine dining.",
      distance: "0.2 km from CBD",
      price: "From AUD 450/night",
      url: "https://www.fourseasons.com/sydney",
    },
    {
      name: "Shangri-La Sydney",
      description: "Elegant rooms with harbour views and world-class amenities.",
      distance: "0.3 km from CBD",
      price: "From AUD 380/night",
      url: "https://www.shangri-la.com/sydney",
    },
    {
      name: "The Grace Hotel Sydney",
      description: "Heritage-listed hotel with modern comforts.",
      distance: "0.5 km from CBD",
      price: "From AUD 250/night",
      url: "https://gracehotel.com.au/",
    },
    {
      name: "Meriton Suites Kent Street",
      description: "Modern apartment-style accommodation with kitchen facilities.",
      distance: "0.4 km from CBD",
      price: "From AUD 200/night",
      url: "https://www.meritonsuites.com.au/",
    },
  ];

  return (
    <section id="accommodation" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-wedding-text">
          Parking & Accommodation
        </h2>

        <div className="max-w-6xl mx-auto space-y-12">
          <Card className="p-8">
            <h3 className="text-2xl font-serif font-semibold mb-4 text-wedding-text">
              Parking Information
            </h3>
            <p className="text-wedding-text-light mb-4">
              Secure parking is available at the venue and nearby locations:
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-wedding-rose flex-shrink-0 mt-0.5" />
                <span>Wilson Parking - 123 Kent Street (24/7 access)</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-wedding-rose flex-shrink-0 mt-0.5" />
                <span>Secure Parking - Sydney CBD (5-minute walk)</span>
              </li>
            </ul>
            <p className="text-wedding-text-light mb-4">
              Ride-sharing services (Uber/Lyft) are readily available throughout Sydney CBD.
            </p>
            <Button
              variant="outline"
              className="border-wedding-rose text-wedding-rose hover:bg-wedding-rose hover:text-white"
              asChild
            >
              <a
                href="https://goo.gl/maps/sydneyCBD"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                View on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </Card>

          <div>
            <h3 className="text-3xl font-serif font-semibold mb-8 text-wedding-text">
              Recommended Hotels
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {hotels.map((hotel, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <h4 className="text-xl font-serif font-semibold mb-3 text-wedding-text">
                    {hotel.name}
                  </h4>
                  <p className="text-wedding-text-light mb-4">{hotel.description}</p>
                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-wedding-text-light">
                      Distance: {hotel.distance}
                    </p>
                    <p className="text-sm font-semibold text-wedding-rose">
                      {hotel.price}
                    </p>
                  </div>
                  <Button
                    className="w-full bg-wedding-rose hover:bg-wedding-rose/90"
                    asChild
                  >
                    <a
                      href={hotel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      Book Now
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </Card>
              ))}
            </div>
            <div className="mt-8 p-6 bg-wedding-cream rounded-2xl text-center">
              <p className="text-wedding-text-light">
                Use code <span className="font-semibold text-wedding-rose">"TALHANIMRAH2026"</span> for
                special wedding rates at participating hotels
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accommodation;
