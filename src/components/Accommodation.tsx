import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const Accommodation = () => {
  const hotels = [
    {
      name: "Hilton Sydney",
      description: "Modern luxury hotel in the heart of Sydney CBD.",
      distance: "0.1 km from CBD / 1.5 km from Doltone House Jones Bay Wharf",
      price: "From AUD 320/night",
      url: "https://www.hilton.com/en/hotels/sydhitw-hilton-sydney/",
    },
    {
      name: "The Star Grand Hotel",
      description: "25% off best available daily Best Flexible Rate.\nUse special code DOLTNSTAR",
      distance: "2 km from CBD / 1.5 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://www.star.com.au/sydney",
    },
    {
      name: "The Darling (The Star Sydney)",
      description: "25% off Best Available Rate.\nUse the promo code DOLTNSTAR",
      distance: "2 km from CBD / 1.5 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://www.star.com.au/sydney",
    },
    {
      name: "Ovolo Woolloomoolloo / 1888",
      description: "20% off Best Available Rate.\nUse the promo code OVODOLT",
      distance: "1.5 km from CBD / 2.5 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://www.ovolohotels.com",
    },
    {
      name: "Sofitel Sydney Darling Harbour",
      description: "10% off Best Available Rate.\nUse the Corporate/Promotional Code BGPG",
      distance: "1 km from CBD / 1 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://www.sofitelsydneydarlingharbour.com.au/",
    },
    {
      name: "Sydney Central Hotel",
      description: "Managed by the Ascott Limited.\n10% off Best Available Rate.\nWhen making reservation please provide booking code SCHDOLTONE",
      distance: "0.5 km from CBD / 2 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://discoverasr.com",
    },
    {
      name: "Pullman Sydney Hyde Park Hotel",
      description: "15% off Best Available Rate.\nWhen making reservation please enter client code and access code in block capitals.\nCompany Name: DOLTONE HOUSE PTY LTD\nClient Code: SC747937159\nAccess Code: DO883AU582",
      distance: "0.3 km from CBD / 1.8 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://www.pullmansydneyhydepark.com.au",
    },
    {
      name: "The Oaks",
      description: "15% off Best Available Rate.\nUse the Corporate/Promotional Code DOLTONE",
      distance: "0.2 km from CBD / 1.6 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://www.oakshotels.com",
    },
    {
      name: "Quest Cronulla Beach",
      description: "15% off Best Available Rate.\nUse the Corporate/Promotional Code QCBDOLTONE",
      distance: "26 km from CBD / 27 km from Doltone House Jones Bay Wharf",
      price: "",
      url: "https://questcronullabeach.com.au",
    },
  ];

  const newcastleHotels = [
    {
      name: "Novotel Newcastle",
      description: "20% off the best unrestricted rate. Discount is already applied in the link below.",
      distance: "200m from Ravella",
      price: "",
      url: "https://www.novotel.com/",
    },
    {
      name: "QT Newcastle",
      description: "1. Click on 'I HAVE A CODE'\n2. In the 'CORPORATE ID' field enter: RAVELLA",
      distance: "700m from Ravella",
      price: "",
      url: "https://www.qthotels.com/newcastle",
    },
    {
      name: "Crystalbrook Kingsley",
      description: "Discount code: RAVELLA24",
      distance: "1.2km from Ravella",
      price: "",
      url: "https://crystalbrookcollection.com/kingsley",
    },
    {
      name: "291 on King",
      description: "15% off the standard rates / Bed & Breakfast rates. Parking onsite available for an additional $35 per vehicle per night. Code: RAVELLA291",
      distance: "1.7km from Ravella",
      price: "",
      url: "https://www.291onking.com.au/",
    },
    {
      name: "Quest Apartments",
      description: "Discount code: RAVWED25",
      distance: "1.7km from Ravella (Newcastle apartments) / 2.4km (Newcastle West apartments)",
      price: "",
      url: "https://www.questapartments.com.au/",
    },
  ];

  return (
    <section id="accommodation" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-wedding-text">
          Accommodation
        </h2>

        <div className="max-w-6xl mx-auto space-y-16">
          {/* Newcastle Hotels */}
          <div>
            <h3 className="text-3xl font-serif font-semibold mb-8 text-wedding-text text-center">
              Newcastle Accommodation
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {newcastleHotels.map((hotel, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <h4 className="text-xl font-serif font-semibold mb-3 text-wedding-text">
                    {hotel.name}
                  </h4>
                  <p className="text-wedding-text-light mb-4 text-sm whitespace-pre-line">{hotel.description}</p>
                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-wedding-text-light">
                      Distance: {hotel.distance}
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
                      Book Here
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          {/* Sydney Hotels */}
          <div>
          <h3 className="text-3xl font-serif font-semibold mb-4 text-wedding-text text-center">
            Sydney Accommodation
          </h3>
          <p className="text-sm text-wedding-text-light text-center mb-8 max-w-4xl mx-auto">
            Please Note: Discounts are based on our occupancy and availability, depending on dates the discount might not be available due to better deals online, hence our best flexible rate will apply.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {hotels.map((hotel, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-serif font-semibold mb-3 text-wedding-text">
                  {hotel.name}
                </h4>
                <p className="text-wedding-text-light mb-4 text-sm whitespace-pre-line">{hotel.description}</p>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accommodation;
