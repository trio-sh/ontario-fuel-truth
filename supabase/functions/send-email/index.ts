import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Zoho SMTP Configuration - using environment variables for security
const SMTP_CONFIG = {
  hostname: "smtp.zoho.com",
  port: 465,
  username: Deno.env.get("ZOHO_SMTP_USERNAME") || "",
  password: Deno.env.get("ZOHO_SMTP_PASSWORD") || "",
};

interface EmailRequest {
  to: string;
  toName: string;
  subject: string;
  html: string;
  from: {
    name: string;
    email: string;
  };
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { to, toName, subject, html, from }: EmailRequest = await req.json();

    // Validate required fields
    if (!to || !subject || !html) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: to, subject, html" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create SMTP client
    const client = new SmtpClient();

    // Connect to Zoho SMTP
    await client.connectTLS({
      hostname: SMTP_CONFIG.hostname,
      port: SMTP_CONFIG.port,
      username: SMTP_CONFIG.username,
      password: SMTP_CONFIG.password,
    });

    // Send email
    await client.send({
      from: `${from?.name || "The 3rd Academy"} <${from?.email || SMTP_CONFIG.username}>`,
      to: toName ? `${toName} <${to}>` : to,
      subject: subject,
      content: html,
      html: html,
    });

    // Close connection
    await client.close();

    console.log(`Email sent successfully to ${to}`);

    return new Response(
      JSON.stringify({ success: true, message: "Email sent successfully" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to send email";

    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
