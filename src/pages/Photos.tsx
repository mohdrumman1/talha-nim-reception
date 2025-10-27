import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Photos = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-wedding-cream">
      <div className="container mx-auto px-6 py-12">
        <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="mb-8 text-wedding-text hover:text-wedding-rose hover:bg-wedding-rose/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <h1 className="text-4xl md:text-6xl font-serif text-center mb-4 text-wedding-text">
          Photos
        </h1>
        <p className="text-center text-wedding-text-light mb-16 max-w-2xl mx-auto text-lg">
          Check back here after the wedding to see photos from our special day.
        </p>

        <div className="max-w-6xl mx-auto">
          <p className="text-center text-wedding-text-light">
            Photo gallery coming soon...
          </p>
        </div>
      </div>
    </div>
  );
};

export default Photos;
