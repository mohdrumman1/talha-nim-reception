import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink } from "lucide-react";

const Parking = () => {
  return (
    <section id="parking" className="py-20 bg-wedding-cream">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-wedding-text">
          Parking
        </h2>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-wedding-text mb-4">Mehndi - Newcastle</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-wedding-rose flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-wedding-text">Bolton Street Garage</p>
                      <p className="text-wedding-text-light">46/50 Bolton St, Newcastle NSW 2300</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-wedding-rose flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-wedding-text">Street Parking</p>
                      <p className="text-wedding-text-light">Available around Ravella</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-wedding-text mb-4">Reception - Sydney</h3>
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-wedding-rose flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-wedding-text">Wilson Parking - Jones Bay Wharf</p>
                    <p className="text-wedding-text-light">17/23 Pirrama Rd, Pyrmont NSW 2009</p>
                  </div>
                </div>
              </div>

              <p className="text-wedding-text-light pt-4">
                Ride-sharing services (Uber/DiDi) are readily available in both locations.
              </p>
            </div>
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
        </div>
      </div>
    </section>
  );
};

export default Parking;
