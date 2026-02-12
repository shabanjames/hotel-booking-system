"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, CheckCircle2, AlertCircle, CalendarDays } from "lucide-react"
import type { Room, Hotel } from "@/lib/data"

interface BookingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  room: Room | null
  hotel: Hotel
}

export function BookingDialog({
  open,
  onOpenChange,
  room,
  hotel,
}: BookingDialogProps) {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!room) return

    setError("")
    setLoading(true)

    try {
      const checkInDate = new Date(checkIn)
      const checkOutDate = new Date(checkOut)

      if (checkOutDate <= checkInDate) {
        setError("Check-out date must be after check-in date")
        setLoading(false)
        return
      }

      if (checkInDate < new Date(new Date().toDateString())) {
        setError("Check-in date cannot be in the past")
        setLoading(false)
        return
      }

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelId: hotel.id,
          roomId: room.id,
          checkIn,
          checkOut,
          guests,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error || "Booking failed")
      } else {
        setSuccess(true)
      }
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setCheckIn("")
    setCheckOut("")
    setGuests(1)
    setError("")
    setSuccess(false)
    setLoading(false)
    onOpenChange(false)
  }

  if (!room) return null

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 0
  const totalPrice = nights * room.price

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">
            Book {room.name}
          </DialogTitle>
          <DialogDescription>
            {hotel.name} &middot; ${room.price}/night
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Booking Confirmed!
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Your reservation at {hotel.name} has been confirmed. You can view
                it in your bookings page.
              </p>
            </div>
            <Button onClick={handleClose} className="w-full">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-2">
                <Label htmlFor="checkin">Check-in</Label>
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="checkin"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="checkout">Check-out</Label>
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="checkout"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="guests">Number of Guests</Label>
              <Input
                id="guests"
                type="number"
                min={1}
                max={room.capacity}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                required
              />
              <p className="text-xs text-muted-foreground">
                Maximum {room.capacity} guests
              </p>
            </div>

            {nights > 0 && (
              <div className="rounded-lg border border-border bg-muted/50 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    ${room.price} x {nights} night{nights > 1 ? "s" : ""}
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    ${totalPrice}
                  </span>
                </div>
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Confirm Booking${totalPrice > 0 ? ` - $${totalPrice}` : ""}`
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
