export interface Hotel {
  id: string
  name: string
  description: string
  location: string
  image: string
  rating: number
  amenities: string[]
}

export interface Room {
  id: string
  hotelId: string
  name: string
  description: string
  price: number
  capacity: number
  image: string
  available: boolean
}

export interface Booking {
  id: string
  userId: string
  userName: string
  userEmail: string
  hotelId: string
  hotelName: string
  roomId: string
  roomName: string
  checkIn: string
  checkOut: string
  guests: number
  totalPrice: number
  status: "confirmed" | "pending" | "cancelled"
  createdAt: string
}

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: "tourist" | "admin"
  createdAt: string
}

export const hotels: Hotel[] = [
  {
    id: "kairav-star",
    name: "KAIRAV STAR HOTEL",
    description:
      "Experience the epitome of Zanzibari hospitality at Kairav Star Hotel. Nestled along the pristine white sand beaches of the Indian Ocean, this luxury beachfront property features Arabic-Swahili architectural details, ornate carved wooden doors, and breathtaking ocean views from every room. Enjoy world-class dining, a full-service spa, and direct beach access.",
    location: "Nungwi Beach, Zanzibar",
    image: "/images/kairav-star-hotel.jpg",
    rating: 4.8,
    amenities: [
      "Beach Access",
      "Swimming Pool",
      "Spa & Wellness",
      "Restaurant",
      "Free WiFi",
      "Airport Transfer",
    ],
  },
  {
    id: "anjal-luxury",
    name: "ANJAL LUXURY",
    description:
      "Anjal Luxury is a premier resort destination on Zanzibar's coast, offering an unmatched blend of modern comfort and traditional island charm. The resort features an infinity pool overlooking the turquoise Indian Ocean, lush tropical gardens with bougainvillea, and elegant suites with private terraces. Ideal for honeymooners and discerning travelers.",
    location: "Kendwa, Zanzibar",
    image: "/images/anjal-luxury.jpg",
    rating: 4.9,
    amenities: [
      "Infinity Pool",
      "Private Beach",
      "Fine Dining",
      "Dive Center",
      "Free WiFi",
      "Concierge",
    ],
  },
  {
    id: "ruustar",
    name: "RUUSTAR HOTEL",
    description:
      "Discover the magic of Stone Town at Ruustar Hotel, a charming boutique property set within a beautifully restored historic building. Featuring intricately carved wooden balconies, coral stone walls, and a lush courtyard with tropical plants and hanging lanterns, Ruustar offers an authentic Zanzibari cultural experience with modern comforts.",
    location: "Stone Town, Zanzibar",
    image: "/images/ruustar-hotel.jpg",
    rating: 4.6,
    amenities: [
      "Rooftop Terrace",
      "Cultural Tours",
      "Restaurant",
      "Free WiFi",
      "Laundry Service",
      "24/7 Reception",
    ],
  },
  {
    id: "shaki",
    name: "SHAKI HOTEL",
    description:
      "Shaki Hotel sits on the stunning waterfront of Zanzibar's east coast, offering guests a serene escape with crystal-clear shallow waters and white sand beaches. The property combines traditional Swahili coastal design with contemporary amenities, featuring a thatched-roof beach bar, water sports center, and spacious rooms with ocean views.",
    location: "Paje Beach, Zanzibar",
    image: "/images/shaki-hotel.jpg",
    rating: 4.7,
    amenities: [
      "Beach Bar",
      "Water Sports",
      "Restaurant",
      "Free WiFi",
      "Bicycle Rental",
      "Garden",
    ],
  },
]

export const rooms: Room[] = [
  // Kairav Star Hotel
  {
    id: "kairav-standard",
    hotelId: "kairav-star",
    name: "Standard Ocean Room",
    description:
      "Comfortable room with partial ocean views, queen-size bed, and modern amenities.",
    price: 120,
    capacity: 2,
    image: "/images/room-standard.jpg",
    available: true,
  },
  {
    id: "kairav-deluxe",
    hotelId: "kairav-star",
    name: "Deluxe Beach Suite",
    description:
      "Spacious suite with direct beach views, king-size bed, private balcony, and luxury bath.",
    price: 250,
    capacity: 3,
    image: "/images/room-deluxe.jpg",
    available: true,
  },
  {
    id: "kairav-premium",
    hotelId: "kairav-star",
    name: "Premium Ocean Suite",
    description:
      "Our finest accommodation with panoramic ocean views, separate living area, and VIP services.",
    price: 420,
    capacity: 4,
    image: "/images/room-suite.jpg",
    available: true,
  },
  // Anjal Luxury
  {
    id: "anjal-garden",
    hotelId: "anjal-luxury",
    name: "Garden View Room",
    description:
      "Elegant room overlooking tropical gardens with king-size bed and ensuite bathroom.",
    price: 180,
    capacity: 2,
    image: "/images/room-standard.jpg",
    available: true,
  },
  {
    id: "anjal-ocean",
    hotelId: "anjal-luxury",
    name: "Ocean View Deluxe",
    description:
      "Premium room with stunning ocean views, private terrace, and luxury amenities.",
    price: 350,
    capacity: 2,
    image: "/images/room-deluxe.jpg",
    available: true,
  },
  {
    id: "anjal-presidential",
    hotelId: "anjal-luxury",
    name: "Presidential Suite",
    description:
      "The ultimate luxury experience with private pool, butler service, and panoramic views.",
    price: 650,
    capacity: 4,
    image: "/images/room-suite.jpg",
    available: true,
  },
  // Ruustar Hotel
  {
    id: "ruustar-classic",
    hotelId: "ruustar",
    name: "Classic Heritage Room",
    description:
      "Cozy room with traditional Zanzibari decor, carved wooden furniture, and courtyard views.",
    price: 90,
    capacity: 2,
    image: "/images/room-standard.jpg",
    available: true,
  },
  {
    id: "ruustar-superior",
    hotelId: "ruustar",
    name: "Superior Terrace Room",
    description:
      "Spacious room with private terrace overlooking Stone Town rooftops and the ocean beyond.",
    price: 160,
    capacity: 2,
    image: "/images/room-deluxe.jpg",
    available: true,
  },
  {
    id: "ruustar-suite",
    hotelId: "ruustar",
    name: "Sultan Suite",
    description:
      "Lavish suite with separate living area, antique furnishings, and rooftop access.",
    price: 280,
    capacity: 3,
    image: "/images/room-suite.jpg",
    available: true,
  },
  // Shaki Hotel
  {
    id: "shaki-beach",
    hotelId: "shaki",
    name: "Beach Bungalow",
    description:
      "Charming thatched-roof bungalow steps from the beach with all modern comforts.",
    price: 110,
    capacity: 2,
    image: "/images/room-standard.jpg",
    available: true,
  },
  {
    id: "shaki-ocean",
    hotelId: "shaki",
    name: "Ocean Front Room",
    description:
      "Direct ocean views from your bed, spacious bathroom, and private sun deck.",
    price: 220,
    capacity: 2,
    image: "/images/room-deluxe.jpg",
    available: true,
  },
  {
    id: "shaki-villa",
    hotelId: "shaki",
    name: "Private Beach Villa",
    description:
      "Exclusive villa with private beach section, outdoor shower, and personal chef service.",
    price: 480,
    capacity: 4,
    image: "/images/room-suite.jpg",
    available: true,
  },
]

// In-memory store for users and bookings
const users: User[] = [
  {
    id: "admin-1",
    name: "Admin",
    email: "admin@zanzibar.com",
    password: "admin123",
    role: "admin",
    createdAt: new Date().toISOString(),
  },
]

const bookings: Booking[] = []

let bookingCounter = 1

export function getUsers() {
  return users
}

export function findUserByEmail(email: string) {
  return users.find((u) => u.email === email)
}

export function findUserById(id: string) {
  return users.find((u) => u.id === id)
}

export function createUser(
  name: string,
  email: string,
  password: string,
): User {
  const user: User = {
    id: `user-${Date.now()}`,
    name,
    email,
    password,
    role: "tourist",
    createdAt: new Date().toISOString(),
  }
  users.push(user)
  return user
}

export function getBookings() {
  return bookings
}

export function getBookingsByUserId(userId: string) {
  return bookings.filter((b) => b.userId === userId)
}

export function createBooking(data: Omit<Booking, "id" | "createdAt">): Booking {
  const booking: Booking = {
    ...data,
    id: `BK-${String(bookingCounter++).padStart(4, "0")}`,
    createdAt: new Date().toISOString(),
  }
  bookings.push(booking)
  return booking
}

export function updateBookingStatus(
  bookingId: string,
  status: Booking["status"],
) {
  const booking = bookings.find((b) => b.id === bookingId)
  if (booking) {
    booking.status = status
    return booking
  }
  return null
}

export function getHotelById(id: string) {
  return hotels.find((h) => h.id === id)
}

export function getRoomsByHotelId(hotelId: string) {
  return rooms.filter((r) => r.hotelId === hotelId)
}

export function getRoomById(id: string) {
  return rooms.find((r) => r.id === id)
}
