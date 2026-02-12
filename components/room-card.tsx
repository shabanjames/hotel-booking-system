"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, DollarSign } from "lucide-react"
import type { Room } from "@/lib/data"

interface RoomCardProps {
  room: Room
  onBook: (roomId: string) => void
  isLoggedIn: boolean
}

export function RoomCard({ room, onBook, isLoggedIn }: RoomCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 transition-shadow hover:shadow-md">
      <div className="flex flex-col sm:flex-row">
        <div className="relative aspect-[4/3] w-full sm:aspect-auto sm:w-64 shrink-0">
          <Image
            src={room.image || "/placeholder.svg"}
            alt={`${room.name} - hotel room`}
            fill
            className="object-cover"
          />
          {room.available ? (
            <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">
              Available
            </Badge>
          ) : (
            <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
              Booked
            </Badge>
          )}
        </div>

        <CardContent className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">
              {room.name}
            </h3>
            <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
              {room.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                Up to {room.capacity} guests
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <DollarSign className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold text-foreground">
                {room.price}
              </span>
              <span className="text-sm text-muted-foreground">/ night</span>
            </div>
            <Button
              onClick={() => onBook(room.id)}
              disabled={!room.available || !isLoggedIn}
              className="shrink-0"
            >
              {!isLoggedIn ? "Login to Book" : "Book Now"}
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}
