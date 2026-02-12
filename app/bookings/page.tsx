"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  CalendarDays,
  Hotel,
  Loader2,
  DoorOpen,
  Users,
  DollarSign,
} from "lucide-react"
import type { Booking } from "@/lib/data"

function StatusBadge({ status }: { status: Booking["status"] }) {
  const variants: Record<
    Booking["status"],
    { className: string; label: string }
  > = {
    confirmed: {
      className: "bg-primary/10 text-primary border-primary/20",
      label: "Confirmed",
    },
    pending: {
      className: "bg-accent/10 text-accent border-accent/20",
      label: "Pending",
    },
    cancelled: {
      className:
        "bg-destructive/10 text-destructive border-destructive/20",
      label: "Cancelled",
    },
  }

  const v = variants[status]
  return (
    <Badge variant="outline" className={v.className}>
      {v.label}
    </Badge>
  )
}

export default function BookingsPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login")
      return
    }
    if (user) {
      fetch("/api/bookings")
        .then((res) => res.json())
        .then((data) => {
          setBookings(data.bookings || [])
          setLoading(false)
        })
        .catch(() => setLoading(false))
    }
  }, [user, authLoading, router])

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-foreground">
          My Bookings
        </h1>
        <p className="mt-1 text-muted-foreground">
          View and manage all your hotel reservations
        </p>
      </div>

      {bookings.length === 0 ? (
        <Card className="border-border/50">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <CalendarDays className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="mb-1 text-lg font-semibold text-foreground">
              No Bookings Yet
            </h2>
            <p className="mb-4 max-w-sm text-sm text-muted-foreground">
              You haven't made any reservations yet. Browse our hotels and book
              your dream Zanzibar getaway.
            </p>
            <Button asChild>
              <Link href="/hotels">Browse Hotels</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="flex flex-col gap-4 lg:hidden">
            {bookings.map((booking) => (
              <Card key={booking.id} className="border-border/50">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base font-semibold">
                        {booking.hotelName}
                      </CardTitle>
                      <CardDescription>{booking.roomName}</CardDescription>
                    </div>
                    <StatusBadge status={booking.status} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      <span>
                        {new Date(booking.checkIn).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DoorOpen className="h-4 w-4" />
                      <span>
                        {new Date(booking.checkOut).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>
                        {booking.guests} guest{booking.guests > 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-foreground">
                      <DollarSign className="h-4 w-4" />
                      <span>${booking.totalPrice}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Booking ID: {booking.id}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Desktop Table */}
          <Card className="hidden border-border/50 lg:block">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Booking ID</TableHead>
                    <TableHead>Hotel</TableHead>
                    <TableHead>Room</TableHead>
                    <TableHead>Check-in</TableHead>
                    <TableHead>Check-out</TableHead>
                    <TableHead>Guests</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-mono text-xs">
                        {booking.id}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Hotel className="h-4 w-4 text-primary" />
                          {booking.hotelName}
                        </div>
                      </TableCell>
                      <TableCell>{booking.roomName}</TableCell>
                      <TableCell>
                        {new Date(booking.checkIn).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {new Date(booking.checkOut).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{booking.guests}</TableCell>
                      <TableCell className="font-semibold">
                        ${booking.totalPrice}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={booking.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
