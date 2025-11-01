import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Timeline from "@/components/Timeline";
import RSVPPage from "@/pages/RSVPPage";
import Parking from "@/components/Parking";
import Accommodation from "@/components/Accommodation";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Countdown />
      <Timeline />
      <div id="rsvp">
        <RSVPPage />
      </div>
      <Parking />
      <Accommodation />
      <footer className="py-8 text-center" style={{ backgroundColor: 'hsl(210, 25%, 94%)' }}>
        <p className="text-foreground">
          If you have any questions, please don't hesitate to contact Farhana on 0404185125, Attiya on 0497295169 or Nimrah on 0429601658.
        </p>
      </footer>
    </div>
  );
};

export default Index;
