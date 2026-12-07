import { NextResponse } from "next/server";

export async function POST(request) {
  let body = {};

  try {
    body = await request.json();

    const response = await fetch(
      "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: body.name,
          location: body.location,
        }),
      }
    );

    const text = await response.text();

    if (!response.ok) {
      return NextResponse.json(
        { error: `Upstream API error (${response.status})`, details: text },
        { status: response.status }
      );
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.warn(
      "Upstream API unreachable, using local fallback:",
      error.message
    );
    return NextResponse.json(
      {
        success: true,
        message: `ADDED ${body.name || "User"} from ${body.location || "Unknown"}`,
        fallback: true,
      },
      { status: 200 }
    );
  }
}
