-- Fix PUBLIC_DATA_EXPOSURE: Remove public read access to sensitive guest data
-- Drop the insecure public policy
DROP POLICY IF EXISTS "Anyone can view RSVPs" ON public.rsvps;

-- Create secure policy: Only authenticated users can view RSVPs
CREATE POLICY "Only authenticated users can view RSVPs"
ON public.rsvps
FOR SELECT
TO authenticated
USING (true);

-- Note: Public INSERT is still allowed for the RSVP form submission
-- Viewing guest data now requires authentication