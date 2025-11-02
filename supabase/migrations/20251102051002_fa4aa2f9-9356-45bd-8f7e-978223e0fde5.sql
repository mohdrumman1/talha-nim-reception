-- Remove the overly permissive SELECT policy on rsvps table
-- This prevents future data exposure if authentication is added later
-- Only backend edge functions with service role can read RSVP data
DROP POLICY IF EXISTS "Only authenticated users can view RSVPs" ON public.rsvps;