import { cookies } from "next/headers"
import { findUserById } from "./data"

export async function getSession() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("session")
  if (!sessionCookie) return null

  try {
    const session = JSON.parse(sessionCookie.value)
    const user = findUserById(session.userId)
    if (!user) return null
    return {
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }
  } catch {
    return null
  }
}
