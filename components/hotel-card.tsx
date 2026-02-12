import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, ArrowRight } from "lucide-react"
import type { Hotel } from "@/lib/data"

interface HotelCardProps {
  hotel: Hotel
}

export function HotelCard({ hotel }: HotelCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={hotel.image || "/placeholder.svg"}
          alt={`${hotel.name} - luxury hotel in ${hotel.location}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge className="gap-1 bg-foreground/80 text-background backdrop-blur-sm">
            <Star className="h-3 w-3 fill-primary text-primary" />
            {hotel.rating}
          </Badge>
        </div>
      </div>

      <CardContent className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {hotel.name}
          </h3>
        </div>

        <div className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {hotel.location}
        </div>

        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {hotel.description}
        </p>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <Badge
              key={amenity}
              variant="secondary"
              className="text-xs font-normal"
            >
              {amenity}
            </Badge>
          ))}
          {hotel.amenities.length > 3 && (
            <Badge variant="secondary" className="text-xs font-normal">
              +{hotel.amenities.length - 3} more
            </Badge>
          )}
        </div>

        <Button asChild className="w-full gap-2">
          <Link href={`/hotels/${hotel.id}`}>
            View Rooms
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
