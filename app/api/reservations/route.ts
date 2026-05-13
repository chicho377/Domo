import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing Supabase env vars");
  return createClient(url, key);
}

export async function GET() {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("reservations")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { guest_name, guest_email, guest_phone, check_in, check_out, guests, total_price, notes } = body;

    if (!guest_name || !guest_email || !guest_phone || !check_in || !check_out) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
    }

    const supabase = getSupabase();

    // Check for conflicts
    const { data: conflicts } = await supabase
      .from("reservations")
      .select("id")
      .eq("status", "confirmed")
      .or(`check_in.lte.${check_out},check_out.gte.${check_in}`);

    if (conflicts && conflicts.length > 0) {
      return NextResponse.json(
        { error: "Las fechas seleccionadas no están disponibles." },
        { status: 409 }
      );
    }

    const { data, error } = await supabase
      .from("reservations")
      .insert([{ guest_name, guest_email, guest_phone, check_in, check_out, guests, total_price, notes, status: "pending" }])
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
