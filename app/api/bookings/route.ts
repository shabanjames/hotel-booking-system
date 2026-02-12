import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import {
  createBooking,
  getBookingsByUserId,
  getHotelById,
  getRoomById,
} from "@/lib/data"

export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const bookings = getBookingsByUserId(session.userId)
  return NextResponse.json({ bookings })
}

export async function POST(request: Request) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { hotelId, roomId, checkIn, checkOut, guests } = await request.json()

    const hotel = getHotelById(hotelId)
    const room = getRoomById(roomId)

    if (!hotel || !room) {
      return NextResponse.json(
        { error: "Hotel or room not found" },
        { status: 404 },
      )
    }

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const nights = Math.ceil(
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24),
    )
    const totalPrice = nights * room.price

    const booking = createBooking({
      userId: session.userId,
      userName: session.name,
      userEmail: session.email,
      hotelId: hotel.id,
      hotelName: hotel.name,
      roomId: room.id,
      roomName: room.name,
      checkIn,
      checkOut,
      guests,
      totalPrice,
      status: "confirmed",
    })

    return NextResponse.json({ booking })
  } catch {
    return NextResponse.json(
      { error: "Booking failed" },
      { status: 500 },
    )
  }
}
