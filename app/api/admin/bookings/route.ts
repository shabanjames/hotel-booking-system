import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { getBookings, updateBookingStatus } from "@/lib/data"

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const bookings = getBookings()
  return NextResponse.json({ bookings })
}

export async function PATCH(request: Request) {
  const session = await getSession()
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { bookingId, status } = await request.json()
    const booking = updateBookingStatus(bookingId, status)

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 },
      )
    }

    return NextResponse.json({ booking })
  } catch {
    return NextResponse.json(
      { error: "Update failed" },
      { status: 500 },
    )
  }
}
