import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink } from "lucide-react";

const Parking = () => {
  return (
    <section id="parking" className="py-20 bg-wedding-cream">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-wedding-text">
          Parking Information
        </h2>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <p className="text-wedding-text-light mb-6 text-lg">
              Secure parking is available at the venue and nearby locations:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-wedding-rose flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-wedding-text">Wilson Parking</p>
                  <p className="text-wedding-text-light">123 Kent Street (24/7 access)</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-wedding-rose flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-wedding-text">Secure Parking</p>
                  <p className="text-wedding-text-light">Sydney CBD (5-minute walk)</p>
                </div>
              </li>
            </ul>
            <p className="text-wedding-text-light mb-6">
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
        </div>
      </div>
    </section>
  );
};

export default Parking;
