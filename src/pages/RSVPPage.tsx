import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Heart, Check, X, Plus, Trash2, ArrowLeft } from "lucide-react";

const events = [
  {
    name: "Mehndi",
    date: "11/06/2026",
    time: "6:00 PM",
    venue: "Garden Venue, Sydney",
  },
  {
    name: "Nikah / Ceremony",
    date: "13/06/2026",
    time: "2:00 PM",
    venue: "Jones Bay Wharf, Doltone House",
  },
  {
    name: "Reception",
    date: "13/06/2026",
    time: "7:00 PM",
    venue: "Jones Bay Wharf, Doltone House",
  },
];

const dietaryOptions = [
  "None",
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "Other",
];

const rsvpSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  numberOfGuests: z.coerce
    .number()
    .min(1, "At least 1 guest required")
    .max(10, "Maximum 10 guests allowed"),
  dietaryRequirements: z.array(z.string()).default([]),
  specialRequests: z.string().optional(),
  eventResponses: z
    .array(
      z.object({
        eventName: z.string(),
        status: z.enum(["Attending", "Not Attending"]),
      })
    )
    .min(1, "Please respond to all events"),
});

type RSVPFormData = z.infer<typeof rsvpSchema>;

const RSVPPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<RSVPFormData | null>(null);
  const [extraGuests, setExtraGuests] = useState<Array<{ name: string; dietary: string }>>([]);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm<RSVPFormData>({
    resolver: zodResolver(rsvpSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      numberOfGuests: 1,
      dietaryRequirements: [],
      specialRequests: "",
      eventResponses: events.map((event) => ({
        eventName: event.name,
        status: "Attending" as const,
      })),
    },
  });

  const numberOfGuests = watch("numberOfGuests");
  const eventResponses = watch("eventResponses");
  const dietaryRequirements = watch("dietaryRequirements");

  const hasAttending = eventResponses?.some((r) => r.status === "Attending");
  const showExtraGuests = hasAttending && numberOfGuests > 1;

  const addExtraGuest = () => {
    if (extraGuests.length < numberOfGuests - 1) {
      setExtraGuests([...extraGuests, { name: "", dietary: "" }]);
    }
  };

  const removeExtraGuest = (index: number) => {
    setExtraGuests(extraGuests.filter((_, i) => i !== index));
  };

  const updateExtraGuest = (index: number, field: "name" | "dietary", value: string) => {
    const updated = [...extraGuests];
    updated[index][field] = value;
    setExtraGuests(updated);
  };

  const onSubmit = async (data: RSVPFormData) => {
    setIsSubmitting(true);

    try {
      const { data: response, error } = await supabase.functions.invoke("submit-rsvp", {
        body: {
          fullName: data.fullName,
          email: data.email,
          numberOfGuests: data.numberOfGuests,
          dietaryRequirements: data.dietaryRequirements,
          specialRequests: data.specialRequests,
          eventResponses: data.eventResponses,
          extraGuests: extraGuests.filter((g) => g.name.trim()),
        },
      });

      if (error) throw error;

      setSubmittedData(data);
      setIsSuccess(true);
      toast({
        title: "RSVP Submitted!",
        description: "Check your email for confirmation details.",
      });
    } catch (error) {
      console.error("RSVP submission error:", error);
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    reset();
    setExtraGuests([]);
    setIsSuccess(false);
    setSubmittedData(null);
  };

  if (isSuccess && submittedData) {
    return (
      <div className="min-h-screen bg-wedding-cream py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            className="mb-8 text-wedding-text-light/40 hover:text-white hover:bg-wedding-rose transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Main Site
          </Button>
          
          <div className="text-center mb-12 animate-in fade-in duration-700">
            <div className="w-20 h-20 bg-wedding-rose rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif mb-4 text-wedding-text">
              Thank you! Your RSVP has been received.
            </h1>
            <p className="text-lg text-wedding-text-light">
              We've sent a confirmation email to {submittedData.email}
            </p>
          </div>

          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-serif mb-6 text-wedding-text">Your RSVP Summary</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-wedding-text-light">Guest Name</p>
                <p className="text-lg font-medium">{submittedData.fullName}</p>
              </div>

              <div>
                <p className="text-sm text-wedding-text-light">Number of Guests</p>
                <p className="text-lg font-medium">{submittedData.numberOfGuests}</p>
              </div>

              {submittedData.dietaryRequirements.length > 0 && (
                <div>
                  <p className="text-sm text-wedding-text-light">Dietary Requirements</p>
                  <p className="text-lg font-medium">
                    {submittedData.dietaryRequirements.join(", ")}
                  </p>
                </div>
              )}

              <div>
                <p className="text-sm text-wedding-text-light mb-3">Event Attendance</p>
                <div className="space-y-3">
                  {submittedData.eventResponses.map((response, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-wedding-cream rounded-lg"
                    >
                      <span className="font-medium">{response.eventName}</span>
                      <span
                        className={`flex items-center gap-2 ${
                          response.status === "Attending"
                            ? "text-wedding-rose"
                            : "text-wedding-text-light"
                        }`}
                      >
                        {response.status === "Attending" ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <X className="w-5 h-5" />
                        )}
                        {response.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="text-center">
            <Button
              onClick={handleReset}
              variant="outline"
              className="border-wedding-rose text-wedding-rose hover:bg-wedding-rose hover:text-white"
            >
              Submit Another RSVP
            </Button>
          </div>

          <p className="text-center text-sm text-wedding-text-light mt-8">
            Need to make changes? Please contact us directly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="mb-8 text-wedding-text-light/40 hover:text-white hover:bg-wedding-rose transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Main Site
        </Button>
        
        <div className="text-center mb-12 animate-in fade-in duration-700">
          <Heart className="w-12 h-12 text-wedding-rose mx-auto mb-4" fill="currentColor" />
          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-wedding-text">
            RSVP to Our Celebrations
          </h1>
          <p className="text-lg text-wedding-text-light max-w-2xl mx-auto">
            We're hosting multiple events leading up to our special day. Please let us know which
            celebrations you'll be joining us for!
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Guest Details Section - NOW FIRST */}
          <Card className="p-6">
            <h2 className="text-2xl font-serif mb-6 text-wedding-text">Guest Details</h2>

            <div className="space-y-6">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  {...register("fullName")}
                  className="mt-2 border-wedding-rose/20 focus-visible:ring-wedding-rose"
                />
                {errors.fullName && (
                  <p className="text-sm text-destructive mt-1">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="mt-2 border-wedding-rose/20 focus-visible:ring-wedding-rose"
                />
                {errors.email && (
                  <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="numberOfGuests">Number of Guests *</Label>
                <Input
                  id="numberOfGuests"
                  type="number"
                  min="1"
                  max="10"
                  {...register("numberOfGuests")}
                  className="mt-2 border-wedding-rose/20 focus-visible:ring-wedding-rose"
                />
                {errors.numberOfGuests && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.numberOfGuests.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="mb-3 block">Dietary Requirements</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {dietaryOptions.map((option) => (
                    <Controller
                      key={option}
                      name="dietaryRequirements"
                      control={control}
                      render={({ field }) => (
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id={option}
                            checked={field.value?.includes(option)}
                            onCheckedChange={(checked) => {
                              const updated = checked
                                ? [...(field.value || []), option]
                                : field.value?.filter((val) => val !== option) || [];
                              field.onChange(updated);
                            }}
                          />
                          <Label htmlFor={option} className="cursor-pointer font-normal">
                            {option}
                          </Label>
                        </div>
                      )}
                    />
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                <Textarea
                  id="specialRequests"
                  {...register("specialRequests")}
                  className="mt-2 border-wedding-rose/20 focus-visible:ring-wedding-rose min-h-24"
                  placeholder="Any special accommodations or requests..."
                />
              </div>
            </div>
          </Card>

          {/* Events Section - NOW SECOND */}
          <Card className="p-6">
            <h2 className="text-2xl font-serif mb-6 text-wedding-text">Event Attendance</h2>
            <p className="text-sm text-wedding-text-light mb-6">
              Please select your attendance for each event
            </p>

            <div className="space-y-6">
              {events.map((event, index) => (
                <Controller
                  key={event.name}
                  name={`eventResponses.${index}.status`}
                  control={control}
                  render={({ field }) => (
                    <div className="p-4 border border-wedding-rose/20 rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-serif font-semibold mb-1">
                            {event.name}
                          </h3>
                          <p className="text-sm text-wedding-text-light">
                            {event.date} • {event.time}
                          </p>
                          <p className="text-sm text-wedding-text-light">{event.venue}</p>
                        </div>

                        <RadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                          className="flex gap-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Attending" id={`${event.name}-attending`} />
                            <Label
                              htmlFor={`${event.name}-attending`}
                              className="cursor-pointer"
                            >
                              Attending
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              value="Not Attending"
                              id={`${event.name}-not-attending`}
                            />
                            <Label
                              htmlFor={`${event.name}-not-attending`}
                              className="cursor-pointer"
                            >
                              Not Attending
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  )}
                />
              ))}
            </div>
          </Card>

          {/* Extra Guests */}
          {showExtraGuests && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-serif text-wedding-text">Additional Guests</h2>
                {extraGuests.length < numberOfGuests - 1 && (
                  <Button
                    type="button"
                    onClick={addExtraGuest}
                    variant="outline"
                    size="sm"
                    className="border-wedding-rose text-wedding-rose hover:bg-wedding-rose hover:text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Guest
                  </Button>
                )}
              </div>

              <p className="text-sm text-wedding-text-light mb-6">
                You've indicated {numberOfGuests} guests. Please provide details for additional
                guests (optional).
              </p>

              <div className="space-y-4">
                {extraGuests.map((guest, index) => (
                  <div
                    key={index}
                    className="p-4 border border-wedding-rose/20 rounded-lg space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <Label>Guest {index + 2}</Label>
                      <Button
                        type="button"
                        onClick={() => removeExtraGuest(index)}
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <Input
                      placeholder="Guest name"
                      value={guest.name}
                      onChange={(e) => updateExtraGuest(index, "name", e.target.value)}
                      className="border-wedding-rose/20 focus-visible:ring-wedding-rose"
                    />
                    <Input
                      placeholder="Dietary requirements"
                      value={guest.dietary}
                      onChange={(e) => updateExtraGuest(index, "dietary", e.target.value)}
                      className="border-wedding-rose/20 focus-visible:ring-wedding-rose"
                    />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Submit Button */}
          <div className="sticky bottom-6 bg-background/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-wedding-rose/20">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                type="button"
                onClick={handleReset}
                variant="outline"
                className="border-wedding-rose/30 hover:bg-wedding-rose/10"
              >
                Reset
              </Button>
              <Button
                type="submit"
                disabled={!isValid || isSubmitting}
                className="bg-wedding-rose hover:bg-wedding-rose/90 text-white px-12 py-6 text-lg rounded-full disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit RSVP"}
              </Button>
            </div>
          </div>
        </form>

        <p className="text-center text-sm text-wedding-text-light mt-8">
          We only use your details for RSVP and seating planning.
        </p>
      </div>
    </div>
  );
};

export default RSVPPage;
