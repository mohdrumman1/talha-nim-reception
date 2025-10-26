-- Create RSVP submissions table
CREATE TABLE public.rsvps (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  number_of_guests INTEGER NOT NULL CHECK (number_of_guests >= 1 AND number_of_guests <= 10),
  dietary_requirements TEXT[] DEFAULT '{}',
  special_requests TEXT,
  event_responses JSONB NOT NULL,
  extra_guests JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert their RSVP (public form)
CREATE POLICY "Anyone can submit RSVP" 
ON public.rsvps 
FOR INSERT 
WITH CHECK (true);

-- Allow anyone to view RSVPs (for summary display)
CREATE POLICY "Anyone can view RSVPs" 
ON public.rsvps 
FOR SELECT 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_rsvps_updated_at
BEFORE UPDATE ON public.rsvps
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();