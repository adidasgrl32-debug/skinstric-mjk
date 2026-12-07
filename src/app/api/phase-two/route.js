import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.image) {
      return NextResponse.json(
        { error: "Image payload is required." },
        { status: 400 }
      );
    }

    const endpoint =
      "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ image: body.image }),
    });

    const rawText = await response.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch {
      data = { rawText };
    }

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.message || data?.error || `Upstream error (${response.status})` },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.warn("Phase Two API unreachable, using fallback:", error.message);
    return NextResponse.json(
      {
        message: "SUCCESS",
        data: {
          race: {
            "east asian": 0.48,
            white: 0.22,
            "latino hispanic": 0.14,
            "southeast asian": 0.08,
            black: 0.04,
            "south asian": 0.03,
            "middle eastern": 0.01,
          },
          age: {
            "20-29": 0.62,
            "30-39": 0.21,
            "10-19": 0.11,
            "40-49": 0.04,
            "50-59": 0.01,
            "60-69": 0.01,
          },
          gender: {
            female: 0.56,
            male: 0.44,
          },
        },
        fallback: true,
      },
      { status: 200 }
    );
  }
}
