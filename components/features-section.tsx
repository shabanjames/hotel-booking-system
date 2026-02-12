import { Search, CreditCard, Shield, HeadphonesIcon } from "lucide-react"

const features = [
  {
    icon: Search,
    title: "Easy Search",
    description:
      "Browse and compare our curated selection of Zanzibar's finest hotels with detailed room information and real photos.",
  },
  {
    icon: CreditCard,
    title: "Instant Booking",
    description:
      "Book your preferred room in seconds. Get instant confirmation and manage your reservations from your personal dashboard.",
  },
  {
    icon: Shield,
    title: "Secure & Trusted",
    description:
      "Your personal information and booking data are protected with secure authentication and reliable management systems.",
  },
  {
    icon: HeadphonesIcon,
    title: "Local Support",
    description:
      "Our team in Zanzibar is ready to help with your stay. From airport transfers to island tours, we have you covered.",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-muted/50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">
            Why Choose Us
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl text-balance">
            Your Zanzibar Booking Made Simple
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
