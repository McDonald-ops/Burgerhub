import { NextResponse } from "next/server";
import { mockUsers } from "@/lib/data";
import { hashPassword } from "@/lib/auth";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = body || {};

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const exists = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return NextResponse.json({ message: "User already exists" }, { status: 409 });
    }

    const hashed = await hashPassword(password);

    const newUser = {
      id: `u_${Date.now()}`,
      name,
      email,
      password: hashed,
      addresses: [],
    };

    mockUsers.push(newUser);

    return NextResponse.json({ message: "User created", user: { id: newUser.id, name, email } }, { status: 201 });
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}