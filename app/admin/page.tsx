"use client"

import React from "react"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Loader2,
  Hotel,
  DoorOpen,
  CalendarDays,
  Users,
  DollarSign,
  TrendingUp,
  BarChart3,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react"
import type { Booking } from "@/lib/data"

interface Stats {
  totalHotels: number
  totalRooms: number
  totalBookings: number
  totalUsers: number
  totalRevenue: number
  confirmedBookings: number
  pendingBookings: number
  cancelledBookings: number
}

function StatCard({
  title,
  value,
  icon: Icon,
  description,
}: {
  title: string
  value: string | number
  icon: React.ElementType
  description?: string
}) {
  return (
    <Card className="border-border/50">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
            {description && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }: { status: Booking["status"] }) {
  const variants: Record<
    Booking["status"],
    { className: string; label: string; icon: React.ElementType }
  > = {
    confirmed: {
      className: "bg-primary/10 text-primary border-primary/20",
      label: "Confirmed",
      icon: CheckCircle,
    },
    pending: {
      className: "bg-accent/10 text-accent border-accent/20",
      label: "Pending",
      icon: Clock,
    },
    cancelled: {
      className:
        "bg-destructive/10 text-destructive border-destructive/20",
      label: "Cancelled",
      icon: XCircle,
    },
  }

  const v = variants[status]
  return (
    <Badge variant="outline" className={`gap-1 ${v.className}`}>
      <v.icon className="h-3 w-3" />
      {v.label}
    </Badge>
  )
}

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<Stats | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const [statsRes, bookingsRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/bookings"),
      ])

      const statsData = await statsRes.json()
      const bookingsData = await bookingsRes.json()

      if (statsRes.ok) setStats(statsData.stats)
      if (bookingsRes.ok) setBookings(bookingsData.bookings || [])
    } catch {
      // Handle silently
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/")
      return
    }
    if (user && user.role === "admin") {
      fetchData()
    }
  }, [user, authLoading, router, fetchData])

  const updateStatus = async (
    bookingId: string,
    status: Booking["status"],
  ) => {
    setUpdating(bookingId)
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, status }),
      })

      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? { ...b, status } : b)),
        )
        // Refresh stats
        const statsRes = await fetch("/api/admin/stats")
        const statsData = await statsRes.json()
        if (statsRes.ok) setStats(statsData.stats)
      }
    } catch {
      // Handle silently
    } finally {
      setUpdating(null)
    }
  }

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
          Admin Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Manage hotels, rooms, and bookings across ZanzibarStays
        </p>
      </div>

      {/* Stats Grid */}
      {stats && (
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Hotels"
            value={stats.totalHotels}
            icon={Hotel}
            description="Properties listed"
          />
          <StatCard
            title="Total Rooms"
            value={stats.totalRooms}
            icon={DoorOpen}
            description="Across all hotels"
          />
          <StatCard
            title="Total Bookings"
            value={stats.totalBookings}
            icon={BarChart3}
            description={`${stats.confirmedBookings} confirmed`}
          />
          <StatCard
            title="Total Revenue"
            value={`$${stats.totalRevenue.toLocaleString()}`}
            icon={TrendingUp}
            description="From confirmed bookings"
          />
        </div>
      )}

      {/* Booking Status Summary */}
      {stats && (
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="flex items-center gap-3 p-4">
              <CheckCircle className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-primary">Confirmed</p>
                <p className="text-xl font-bold text-foreground">
                  {stats.confirmedBookings}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-accent/20 bg-accent/5">
            <CardContent className="flex items-center gap-3 p-4">
              <Clock className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm font-medium text-accent">Pending</p>
                <p className="text-xl font-bold text-foreground">
                  {stats.pendingBookings}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-destructive/20 bg-destructive/5">
            <CardContent className="flex items-center gap-3 p-4">
              <XCircle className="h-5 w-5 text-destructive" />
              <div>
                <p className="text-sm font-medium text-destructive">
                  Cancelled
                </p>
                <p className="text-xl font-bold text-foreground">
                  {stats.cancelledBookings}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Bookings Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">All Bookings</CardTitle>
          <CardDescription>
            Manage and update booking statuses for all reservations
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {bookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CalendarDays className="mb-3 h-10 w-10 text-muted-foreground" />
              <p className="text-muted-foreground">No bookings yet</p>
            </div>
          ) : (
            <>
              {/* Mobile Cards */}
              <div className="flex flex-col gap-4 p-4 lg:hidden">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="border-border/50">
                    <CardContent className="p-4">
                      <div className="mb-3 flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-foreground">
                            {booking.hotelName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {booking.roomName}
                          </p>
                        </div>
                        <StatusBadge status={booking.status} />
                      </div>

                      <div className="mb-3 grid grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Users className="h-3.5 w-3.5" />
                          {booking.userName}
                        </div>
                        <div className="flex items-center gap-1.5 font-semibold text-foreground">
                          <DollarSign className="h-3.5 w-3.5" />$
                          {booking.totalPrice}
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {new Date(booking.checkIn).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <DoorOpen className="h-3.5 w-3.5" />
                          {new Date(booking.checkOut).toLocaleDateString()}
                        </div>
                      </div>

                      <Select
                        defaultValue={booking.status}
                        onValueChange={(value) =>
                          updateStatus(
                            booking.id,
                            value as Booking["status"],
                          )
                        }
                        disabled={updating === booking.id}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden lg:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Guest</TableHead>
                      <TableHead>Hotel</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead>Check-in</TableHead>
                      <TableHead>Check-out</TableHead>
                      <TableHead>Guests</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-mono text-xs">
                          {booking.id}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{booking.userName}</p>
                            <p className="text-xs text-muted-foreground">
                              {booking.userEmail}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{booking.hotelName}</TableCell>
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
                        <TableCell>
                          <Select
                            defaultValue={booking.status}
                            onValueChange={(value) =>
                              updateStatus(
                                booking.id,
                                value as Booking["status"],
                              )
                            }
                            disabled={updating === booking.id}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="confirmed">
                                Confirmed
                              </SelectItem>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="cancelled">
                                Cancelled
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
