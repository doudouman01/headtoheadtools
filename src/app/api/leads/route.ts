import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || "";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, sector, source } = body;

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    if (!sector || !source) {
      return NextResponse.json(
        { error: "Missing sector or source" },
        { status: 400 }
      );
    }

    // Insert into Supabase
    if (supabaseUrl && supabaseServiceKey) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      const { error: dbError } = await supabase
        .from("leads")
        .upsert(
          { email, sector, source, created_at: new Date().toISOString() },
          { onConflict: "email" }
        );

      if (dbError) {
        console.error("Supabase error:", dbError);
      }
    }

    // Sync to Brevo
    const brevoApiKey = process.env.BREVO_API_KEY;
    if (brevoApiKey) {
      // Map sectors to Brevo list IDs
      const sectorListMap: Record<string, number> = {
        legal: 11,
        "real-estate": 12,
        hr: 13,
        nursing: 14,
        "financial-advisors": 15,
        accounting: 16,
        coaching: 17,
        healthcare: 18,
        insurance: 19,
        sales: 20,
        restaurants: 21,
        ecommerce: 22,
      };

      const listId = sectorListMap[sector] || 11;

      try {
        await fetch("https://api.brevo.com/v3/contacts", {
          method: "POST",
          headers: {
            "api-key": brevoApiKey,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email,
            listIds: [listId],
            attributes: {
              SECTOR: sector,
              SOURCE: source,
            },
            updateEnabled: true,
          }),
        });
      } catch (brevoError) {
        console.error("Brevo sync error:", brevoError);
        // Don't fail the request if Brevo sync fails
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
