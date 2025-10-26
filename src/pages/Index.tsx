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
    </div>
  );
};

export default Index;
