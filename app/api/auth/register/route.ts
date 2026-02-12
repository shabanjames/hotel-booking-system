import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { findUserByEmail, createUser } from "@/lib/data"

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json()

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      )
    }

    const existing = findUserByEmail(email)
    if (existing) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 },
      )
    }

    const user = createUser(name, email, password)

    const cookieStore = await cookies()
    cookieStore.set(
      "session",
      JSON.stringify({ userId: user.id, role: user.role }),
      {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      },
    )

    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  } catch {
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 },
    )
  }
}
