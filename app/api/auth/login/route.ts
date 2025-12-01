import { type NextRequest, NextResponse } from "next/server";

// Mock users database
const MOCK_USERS = [
  { email: "demo@example.com", password: "demo123" },
  { email: "test@example.com", password: "test123" },
];

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();

    const email = formData["email"] as string;
    const password = formData["password"] as string;

    // Validate credentials
    const userExists = MOCK_USERS.some(
      (u) => u.email === email && u.password === password
    );

    if (!userExists) {
      return NextResponse.json(
        { message: "Unauthorized: Invalid credentials" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: "Login successful",
    });
  } catch (error) {
    console.error("Detection error:", error);
    return NextResponse.json(
      { message: "Detection failed", status: "error" },
      { status: 500 }
    );
  }
}
