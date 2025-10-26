import { Heart } from "lucide-react";

const Story = () => {
  const milestones = [
    {
      date: "June 2006",
      title: "First Meeting",
      description: "We met as kids.",
    },
    {
      date: "December 2023",
      title: "First Date",
      description: "Dinner at our favorite restaurant.",
    },
    {
      date: "August 2024",
      title: "Baat Pakki",
      description: "Made Our Special Relationship Official.",
    },
    {
      date: "Jan 2025",
      title: "The Proposal",
      description: "A magical evening under the stars.",
    },
  ];

  return (
    <section id="story" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-wedding-text">
          Our Love Story
        </h2>
        <div className="max-w-4xl mx-auto space-y-12">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="relative flex flex-col md:flex-row gap-8 items-center animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex-shrink-0 w-32 text-center">
                <div className="text-xl font-serif text-wedding-rose font-semibold">
                  {milestone.date}
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-wedding-rose flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" fill="white" />
                </div>
              </div>
              <div className="flex-1 bg-card p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-serif font-semibold mb-2 text-wedding-text">
                  {milestone.title}
                </h3>
                <p className="text-wedding-text-light">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Story;
