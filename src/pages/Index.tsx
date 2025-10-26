import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Story from "@/components/Story";
import RSVP from "@/components/RSVP";
import Accommodation from "@/components/Accommodation";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Countdown />
      <Story />
      <RSVP />
      <Accommodation />
    </div>
  );
};

export default Index;
