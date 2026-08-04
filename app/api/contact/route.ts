import { NextResponse } from "next/server";
import { addContact } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // Basic validation
    if (!data.name || !data.email || !data.message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    
    const newContact = await addContact(data);
    
    return NextResponse.json({ success: true, data: newContact });
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
