import { NextResponse } from "next/server";
import { gemini } from "@/lib/gemini";

export async function GET() {
  try {
    const response = await gemini.models.generateContent({
      model: "gemini-flash-latest",
      contents: "Explain what a legal case summary is in one sentence.",
    });

    return NextResponse.json({
      success: true,
      response: response.text,
    });
  } catch (error) {
    console.error("Gemini error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Gemini API request failed",
      },
      { status: 500 }
    );
  }
}