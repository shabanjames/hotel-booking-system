import { hotels } from "@/lib/data"
import { HotelCard } from "@/components/hotel-card"
import { MapPin } from "lucide-react"

export const metadata = {
  title: "Browse Hotels - ZanzibarStays",
  description:
    "Explore our curated selection of luxury hotels across Zanzibar. Find the perfect beachfront resort or boutique hotel for your island getaway.",
}

export default function HotelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
      <div className="mb-10">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
          <MapPin className="h-4 w-4" />
          Zanzibar, Tanzania
        </div>
        <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
          Our Hotels
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          Browse our handpicked selection of premium hotels across the beautiful
          island of Zanzibar. Each property is chosen for its exceptional service,
          stunning location, and authentic island experience.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  )
}
