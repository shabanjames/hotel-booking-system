import { Hotel, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Hotel className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">
                Zanzibar<span className="text-primary">Stays</span>
              </span>
            </div>
            <p className="leading-relaxed text-background/70">
              Your premier destination for luxury hotel bookings in the
              beautiful island of Zanzibar, Tanzania.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link
                href="/hotels"
                className="text-sm text-background/70 transition-colors hover:text-background"
              >
                Browse Hotels
              </Link>
              <Link
                href="/auth/register"
                className="text-sm text-background/70 transition-colors hover:text-background"
              >
                Register
              </Link>
              <Link
                href="/auth/login"
                className="text-sm text-background/70 transition-colors hover:text-background"
              >
                Login
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Contact</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-background/70">
                <MapPin className="h-4 w-4 shrink-0" />
                Stone Town, Zanzibar, Tanzania
              </div>
              <div className="flex items-center gap-2 text-sm text-background/70">
                <Phone className="h-4 w-4 shrink-0" />
                +255 24 223 4567
              </div>
              <div className="flex items-center gap-2 text-sm text-background/70">
                <Mail className="h-4 w-4 shrink-0" />
                info@zanzibarstays.com
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-background/10 pt-6 text-center text-sm text-background/50">
          2026 ZanzibarStays. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
