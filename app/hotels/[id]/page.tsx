"use client"

import React from "react"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { hotels, rooms } from "@/lib/data"
import { RoomCard } from "@/components/room-card"
import { BookingDialog } from "@/components/booking-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Star,
  MapPin,
  ArrowLeft,
  Wifi,
  UtensilsCrossed,
  Waves,
  Dumbbell,
  Car,
  Palmtree,
} from "lucide-react"
import type { Room } from "@/lib/data"

const amenityIcons: Record<string, React.ElementType> = {
  "Free WiFi": Wifi,
  Restaurant: UtensilsCrossed,
  "Fine Dining": UtensilsCrossed,
  "Swimming Pool": Waves,
  "Infinity Pool": Waves,
  "Beach Access": Palmtree,
  "Private Beach": Palmtree,
  "Spa & Wellness": Dumbbell,
  "Airport Transfer": Car,
}

export default function HotelDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  const hotel = hotels.find((h) => h.id === params.id)
  const hotelRooms = rooms.filter((r) => r.hotelId === params.id)

  if (!hotel) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <h1 className="mb-2 font-serif text-2xl font-bold text-foreground">
          Hotel Not Found
        </h1>
        <p className="mb-4 text-muted-foreground">
          The hotel you are looking for does not exist.
        </p>
        <Button asChild>
          <Link href="/hotels">Back to Hotels</Link>
        </Button>
      </div>
    )
  }

  const handleBook = (roomId: string) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    const room = hotelRooms.find((r) => r.id === roomId)
    if (room) {
      setSelectedRoom(room)
      setBookingDialogOpen(true)
    }
  }

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-64 sm:h-80 lg:h-96">
        <Image
          src={hotel.image || "/placeholder.svg"}
          alt={`${hotel.name} - ${hotel.location}`}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-8 lg:px-8">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mb-4 border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/20 hover:text-primary-foreground"
            >
              <Link href="/hotels">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Hotels
              </Link>
            </Button>
            <h1 className="mb-2 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              {hotel.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5 text-primary-foreground/90">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{hotel.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-primary-foreground/90">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-medium">{hotel.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        {/* Description and Amenities */}
        <div className="mb-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-3 font-serif text-xl font-semibold text-foreground">
              About This Hotel
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {hotel.description}
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-serif text-xl font-semibold text-foreground">
              Amenities
            </h2>
            <div className="flex flex-wrap gap-2">
              {hotel.amenities.map((amenity) => {
                const Icon = amenityIcons[amenity]
                return (
                  <Badge
                    key={amenity}
                    variant="secondary"
                    className="gap-1.5 px-3 py-1.5 text-sm"
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" />}
                    {amenity}
                  </Badge>
                )
              })}
            </div>
          </div>
        </div>

        {/* Rooms */}
        <div>
          <h2 className="mb-4 font-serif text-xl font-semibold text-foreground">
            Available Rooms
          </h2>
          {!user && (
            <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm text-primary">
              <Link href="/auth/login" className="font-medium underline">
                Sign in
              </Link>{" "}
              or{" "}
              <Link href="/auth/register" className="font-medium underline">
                create an account
              </Link>{" "}
              to book a room.
            </div>
          )}
          <div className="flex flex-col gap-4">
            {hotelRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                onBook={handleBook}
                isLoggedIn={!!user}
              />
            ))}
          </div>
        </div>
      </div>

      <BookingDialog
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
        room={selectedRoom}
        hotel={hotel}
      />
    </div>
  )
}
