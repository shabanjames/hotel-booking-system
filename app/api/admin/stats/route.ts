import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { getBookings, getUsers, hotels, rooms } from "@/lib/data"

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const bookings = getBookings()
  const users = getUsers()

  const totalRevenue = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + b.totalPrice, 0)

  return NextResponse.json({
    stats: {
      totalHotels: hotels.length,
      totalRooms: rooms.length,
      totalBookings: bookings.length,
      totalUsers: users.filter((u) => u.role === "tourist").length,
      totalRevenue,
      confirmedBookings: bookings.filter((b) => b.status === "confirmed").length,
      pendingBookings: bookings.filter((b) => b.status === "pending").length,
      cancelledBookings: bookings.filter((b) => b.status === "cancelled").length,
    },
  })
}
