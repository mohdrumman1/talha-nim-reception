import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const RSVP = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "1",
    dietary: "",
    requests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "RSVP Submitted!",
      description: "Thank you for confirming your attendance. We can't wait to celebrate with you!",
    });
    setFormData({
      name: "",
      email: "",
      guests: "1",
      dietary: "",
      requests: "",
    });
  };

  return (
    <section id="rsvp" className="py-20 bg-wedding-cream">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-wedding-text">
          RSVP
        </h2>
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-6"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="border-wedding-rose/20 focus-visible:ring-wedding-rose"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="border-wedding-rose/20 focus-visible:ring-wedding-rose"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="guests">Number of Guests</Label>
            <Select
              value={formData.guests}
              onValueChange={(value) => setFormData({ ...formData, guests: value })}
            >
              <SelectTrigger className="border-wedding-rose/20 focus:ring-wedding-rose">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dietary">Dietary Requirements</Label>
            <Input
              id="dietary"
              value={formData.dietary}
              onChange={(e) => setFormData({ ...formData, dietary: e.target.value })}
              className="border-wedding-rose/20 focus-visible:ring-wedding-rose"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="requests">Special Requests</Label>
            <Textarea
              id="requests"
              value={formData.requests}
              onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
              className="border-wedding-rose/20 focus-visible:ring-wedding-rose min-h-24"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-wedding-rose hover:bg-wedding-rose/90 text-white py-6 text-lg rounded-full"
          >
            Submit RSVP
          </Button>
        </form>
      </div>
    </section>
  );
};

export default RSVP;
