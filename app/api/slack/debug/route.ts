import { NextResponse } from "next/server";

export async function GET() {
  const clientId = process.env.SLACK_CLIENT_ID || "";
  const clientSecret = process.env.SLACK_CLIENT_SECRET || "";

  return NextResponse.json({
    client_id_set: clientId.length > 0,
    client_id_prefix: clientId.slice(0, 6) + "...",
    client_secret_set: clientSecret.length > 0,
    client_secret_length: clientSecret.length,
    client_secret_prefix: clientSecret.slice(0, 4) + "...",
  });
}
