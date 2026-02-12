import { hotels } from "@/lib/data"
import { HotelCard } from "@/components/hotel-card"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FeaturedHotels() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
            Our Hotels
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            Handpicked Zanzibar Hotels
          </h2>
          <p className="mt-2 max-w-lg text-muted-foreground leading-relaxed">
            Each property offers a unique blend of local charm and modern luxury,
            set against the stunning backdrop of the Indian Ocean.
          </p>
        </div>
        <Button asChild variant="outline" className="shrink-0 gap-2 bg-transparent">
          <Link href="/hotels">
            View All Hotels
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </section>
  )
}
