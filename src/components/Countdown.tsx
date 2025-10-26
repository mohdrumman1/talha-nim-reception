import { useState, useEffect } from "react";

const Countdown = () => {
  const weddingDate = new Date("2026-06-13T00:00:00").getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  return (
    <section id="countdown" className="py-20 bg-wedding-cream">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-wedding-text">
          Counting Down to Our Special Day
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { label: "days", value: timeLeft.days },
            { label: "hours", value: timeLeft.hours },
            { label: "minutes", value: timeLeft.minutes },
            { label: "seconds", value: timeLeft.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-5xl md:text-6xl font-serif font-bold text-wedding-rose mb-2">
                {item.value}
              </div>
              <div className="text-lg text-wedding-text-light">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Countdown;
