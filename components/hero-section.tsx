import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MapPin, Star, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/zanzibar-hero.jpg"
          alt="Beautiful Zanzibar coastline with turquoise waters and white sand"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center lg:px-8 lg:py-36">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground backdrop-blur-sm">
          <MapPin className="h-4 w-4" />
          Zanzibar, Tanzania
        </div>

        <h1 className="mb-6 max-w-4xl font-serif text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl text-balance">
          Discover Paradise in Zanzibar
        </h1>

        <p className="mb-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 text-pretty">
          Book your dream stay at the finest hotels across the spice island.
          From beachfront resorts to historic Stone Town boutiques, experience
          Zanzibar like never before.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="px-8 text-base"
          >
            <Link href="/hotels">Browse Hotels</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary-foreground/30 bg-primary-foreground/10 px-8 text-base text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/20 hover:text-primary-foreground"
          >
            <Link href="/auth/register">Create Account</Link>
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2 text-primary-foreground/80">
            <Star className="h-5 w-5 fill-primary text-primary" />
            <span className="text-sm font-medium">4 Premium Hotels</span>
          </div>
          <div className="flex items-center gap-2 text-primary-foreground/80">
            <MapPin className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">Best Locations</span>
          </div>
          <div className="flex items-center gap-2 text-primary-foreground/80">
            <Shield className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">Secure Booking</span>
          </div>
        </div>
      </div>
    </section>
  )
}
