import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// HTML escaping function to prevent XSS in email templates
function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

interface RSVPRequest {
  fullName: string;
  email: string;
  numberOfGuests: number;
  dietaryRequirements: string[];
  specialRequests?: string;
  eventResponses: Array<{ eventName: string; status: string }>;
  extraGuests?: Array<{ name: string; dietary: string }>;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    const rsvpData: RSVPRequest = await req.json();

    console.log("Received RSVP submission:", rsvpData);

    // Validate required fields
    if (!rsvpData.fullName || rsvpData.fullName.length < 2) {
      throw new Error("Full name must be at least 2 characters");
    }

    if (!rsvpData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rsvpData.email)) {
      throw new Error("Valid email is required");
    }

    if (!rsvpData.numberOfGuests || rsvpData.numberOfGuests < 1 || rsvpData.numberOfGuests > 10) {
      throw new Error("Number of guests must be between 1 and 10");
    }

    if (!rsvpData.eventResponses || rsvpData.eventResponses.length === 0) {
      throw new Error("At least one event response is required");
    }

    // Rate limiting: Check for duplicate submissions within last hour
    const oneHourAgo = new Date(Date.now() - 3600000).toISOString();
    const { data: recentSubmissions } = await supabase
      .from("rsvps")
      .select("created_at")
      .eq("email", rsvpData.email.trim().toLowerCase())
      .gte("created_at", oneHourAgo)
      .limit(1);

    if (recentSubmissions && recentSubmissions.length > 0) {
      throw new Error("You've already submitted an RSVP recently. Please wait before submitting again.");
    }

    // Insert into database (no RETURNING to avoid RLS on SELECT)
    const { error: dbError } = await supabase
      .from("rsvps")
      .insert({
        full_name: rsvpData.fullName.trim(),
        email: rsvpData.email.trim().toLowerCase(),
        number_of_guests: rsvpData.numberOfGuests,
        dietary_requirements: rsvpData.dietaryRequirements || [],
        special_requests: rsvpData.specialRequests?.trim() || null,
        event_responses: rsvpData.eventResponses,
        extra_guests: rsvpData.extraGuests || [],
      });

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error("Failed to save RSVP");
    }

    console.log("RSVP saved to database");

    // Build event summary for email
    const attendingEvents = rsvpData.eventResponses
      .filter((e) => e.status === "Attending")
      .map((e) => e.eventName)
      .join(", ");

    const notAttendingEvents = rsvpData.eventResponses
      .filter((e) => e.status === "Not Attending")
      .map((e) => e.eventName)
      .join(", ");

    const dietaryText = rsvpData.dietaryRequirements && rsvpData.dietaryRequirements.length > 0
      ? rsvpData.dietaryRequirements.join(", ")
      : "None specified";

    // Send confirmation email
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: 'Inter', -apple-system, sans-serif; line-height: 1.6; color: #3d3127; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .header h1 { font-family: 'Playfair Display', serif; font-size: 32px; color: #e85a7f; margin: 0; }
            .content { background: #fef9f6; border-radius: 12px; padding: 30px; margin-bottom: 20px; }
            .section { margin-bottom: 20px; }
            .section h2 { font-family: 'Playfair Display', serif; font-size: 20px; color: #3d3127; margin-bottom: 10px; }
            .event-list { padding-left: 20px; }
            .footer { text-align: center; color: #8b7969; font-size: 14px; }
            .divider { border-top: 2px solid: #e85a7f; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>RSVP Confirmation</h1>
              <p>Talha & Nimrah's Wedding</p>
            </div>
            
            <div class="content">
              <p>Dear ${escapeHtml(rsvpData.fullName)},</p>
              <p>Thank you for your RSVP! We have received your response and are so excited to celebrate with you.</p>
              
              <div class="divider"></div>
              
              <div class="section">
                <h2>Your RSVP Details</h2>
                <p><strong>Number of Guests:</strong> ${rsvpData.numberOfGuests}</p>
                <p><strong>Dietary Requirements:</strong> ${escapeHtml(dietaryText)}</p>
                ${rsvpData.specialRequests ? `<p><strong>Special Requests:</strong> ${escapeHtml(rsvpData.specialRequests)}</p>` : ""}
              </div>
              
              ${attendingEvents ? `
              <div class="section">
                <h2>Events You'll Be Attending</h2>
                <p class="event-list">${escapeHtml(attendingEvents)}</p>
              </div>
              ` : ""}
              
              ${notAttendingEvents ? `
              <div class="section">
                <h2>Events You Won't Be Attending</h2>
                <p class="event-list">${escapeHtml(notAttendingEvents)}</p>
              </div>
              ` : ""}
              
              ${rsvpData.extraGuests && rsvpData.extraGuests.length > 0 ? `
              <div class="section">
                <h2>Additional Guests</h2>
                ${rsvpData.extraGuests.map((guest) => `
                  <p>• ${escapeHtml(guest.name)}${guest.dietary ? ` (${escapeHtml(guest.dietary)})` : ""}</p>
                `).join("")}
              </div>
              ` : ""}
            </div>
            
            <div class="footer">
              <p>We can't wait to celebrate with you on June 13th, 2026!</p>
              <p>If you need to make any changes to your RSVP, please contact us directly.</p>
              <p style="margin-top: 20px;">With love,<br/>Talha & Nimrah</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const emailResponse = await resend.emails.send({
      from: "Talha & Nimrah Wedding <onboarding@resend.dev>",
      to: [rsvpData.email],
      subject: "RSVP Confirmation - Talha & Nimrah's Wedding",
      html: emailHtml,
    });

    console.log("Confirmation email sent:", emailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "RSVP submitted successfully"
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in submit-rsvp function:", error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message || "Failed to submit RSVP" 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
