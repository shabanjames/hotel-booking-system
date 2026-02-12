import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { findUserByEmail } from "@/lib/data"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 },
      )
    }

    const user = findUserByEmail(email)
    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      )
    }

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
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
