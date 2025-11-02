-- Drop the existing policy
DROP POLICY IF EXISTS "Anyone can submit RSVP" ON public.rsvps;

-- Create a permissive policy that allows anonymous and authenticated users to insert RSVPs
CREATE POLICY "Anyone can submit RSVP"
ON public.rsvps
FOR INSERT
TO anon, authenticated
WITH CHECK (true);