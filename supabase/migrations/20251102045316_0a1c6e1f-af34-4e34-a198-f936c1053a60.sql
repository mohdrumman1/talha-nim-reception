-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Anyone can submit RSVP" ON public.rsvps;

-- Create a permissive policy that allows anyone to insert RSVPs
CREATE POLICY "Anyone can submit RSVP"
ON public.rsvps
FOR INSERT
TO public
WITH CHECK (true);