export type Destination = {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  price: number;
  duration: string;
  rating: number;
};

export const destinations: Destination[] = [
  { id: "goa", name: "Goa", country: "India", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=80", description: "Sun-soaked beaches, Portuguese heritage, and vibrant nightlife.", price: 8999, duration: "4D / 3N", rating: 4.7 },
  { id: "manali", name: "Manali", country: "India", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=80", description: "Snowy peaks, pine forests and adventure in the Himalayas.", price: 12499, duration: "5D / 4N", rating: 4.8 },
  { id: "kerala", name: "Kerala", country: "India", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=80", description: "Backwaters, houseboats and lush green tea gardens.", price: 14999, duration: "6D / 5N", rating: 4.9 },
  { id: "kashmir", name: "Kashmir", country: "India", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=1200&q=80", description: "Paradise on earth — Dal Lake, gondolas and snow valleys.", price: 17999, duration: "6D / 5N", rating: 4.9 },
  { id: "jaipur", name: "Jaipur", country: "India", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&q=80", description: "The Pink City with royal palaces and desert charm.", price: 7999, duration: "4D / 3N", rating: 4.6 },
  { id: "bali", name: "Bali", country: "Indonesia", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80", description: "Tropical paradise with temples, rice terraces and beaches.", price: 39999, duration: "7D / 6N", rating: 4.9 },
  { id: "maldives", name: "Maldives", country: "Maldives", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80", description: "Overwater villas and turquoise lagoons — pure luxury.", price: 74999, duration: "5D / 4N", rating: 5.0 },
  { id: "dubai", name: "Dubai", country: "UAE", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80", description: "Futuristic skyline, desert safaris and world-class shopping.", price: 49999, duration: "5D / 4N", rating: 4.8 },
];

export type Package = {
  id: string;
  title: string;
  category: "Family" | "Honeymoon" | "Adventure" | "Solo" | "Weekend";
  image: string;
  price: number;
  days: number;
  hotel: string;
  transport: string;
  food: string;
  destinationId: string;
};

export const packages: Package[] = [
  { id: "p1", title: "Kerala Family Escape", category: "Family", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1000&q=80", price: 24999, days: 6, hotel: "4★ Resort", transport: "AC Cab + Flights", food: "Breakfast + Dinner", destinationId: "kerala" },
  { id: "p2", title: "Maldives Honeymoon Bliss", category: "Honeymoon", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1000&q=80", price: 89999, days: 5, hotel: "5★ Overwater Villa", transport: "Speedboat Transfer", food: "All Inclusive", destinationId: "maldives" },
  { id: "p3", title: "Manali Adventure Rush", category: "Adventure", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1000&q=80", price: 18499, days: 5, hotel: "3★ Mountain Stay", transport: "Volvo + SUV", food: "Breakfast", destinationId: "manali" },
  { id: "p4", title: "Bali Solo Explorer", category: "Solo", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000&q=80", price: 44999, days: 7, hotel: "Boutique Villa", transport: "Flights + Scooter", food: "Breakfast", destinationId: "bali" },
  { id: "p5", title: "Goa Weekend Vibes", category: "Weekend", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1000&q=80", price: 8999, days: 3, hotel: "3★ Beach Hotel", transport: "AC Cab", food: "Breakfast", destinationId: "goa" },
  { id: "p6", title: "Dubai Luxury Family", category: "Family", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1000&q=80", price: 62999, days: 5, hotel: "5★ Downtown", transport: "Flights + Cab", food: "Breakfast + Dinner", destinationId: "dubai" },
  { id: "p7", title: "Kashmir Romantic Retreat", category: "Honeymoon", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=1000&q=80", price: 32999, days: 6, hotel: "Luxury Houseboat", transport: "Flights + Cab", food: "Breakfast + Dinner", destinationId: "kashmir" },
  { id: "p8", title: "Jaipur Heritage Weekend", category: "Weekend", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1000&q=80", price: 9999, days: 3, hotel: "Heritage Haveli", transport: "AC Cab", food: "Breakfast", destinationId: "jaipur" },
];

export type Hotel = {
  id: string;
  name: string;
  location: string;
  image: string;
  pricePerNight: number;
  roomType: string;
  stars: number;
  availableRooms: number;
};

export const hotels: Hotel[] = [
  { id: "h1", name: "The Leela Palace", location: "Goa, India", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=80", pricePerNight: 12500, roomType: "Deluxe Sea View", stars: 5, availableRooms: 6 },
  { id: "h2", name: "Snow Valley Resort", location: "Manali, India", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1000&q=80", pricePerNight: 4800, roomType: "Mountain Suite", stars: 4, availableRooms: 3 },
  { id: "h3", name: "Backwater Ripples", location: "Kerala, India", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1000&q=80", pricePerNight: 6200, roomType: "Lake Facing", stars: 4, availableRooms: 8 },
  { id: "h4", name: "Conrad Maldives", location: "Rangali Island, Maldives", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1000&q=80", pricePerNight: 42000, roomType: "Overwater Villa", stars: 5, availableRooms: 2 },
  { id: "h5", name: "Burj Al Arab Jumeirah", location: "Dubai, UAE", image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000&q=80", pricePerNight: 68000, roomType: "Panoramic Suite", stars: 5, availableRooms: 4 },
  { id: "h6", name: "Rambagh Palace", location: "Jaipur, India", image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1000&q=80", pricePerNight: 22000, roomType: "Royal Suite", stars: 5, availableRooms: 5 },
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000&q=80",
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1000&q=80",
  "https://images.unsplash.com/photo-1528127269322-539801943592?w=1000&q=80",
  "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1000&q=80",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1000&q=80",
  "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1000&q=80",
  "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1000&q=80",
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1000&q=80",
  "https://images.unsplash.com/photo-1499363536502-87642509e31b?w=1000&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1000&q=80",
  "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1000&q=80",
];

export const testimonials = [
  { name: "Ananya Sharma", trip: "Bali Honeymoon", quote: "TripNova made our honeymoon effortless — every detail was perfect.", avatar: "https://i.pravatar.cc/120?img=47" },
  { name: "Rohit Verma", trip: "Manali Adventure", quote: "Best trekking experience of my life. The guides were phenomenal.", avatar: "https://i.pravatar.cc/120?img=12" },
  { name: "Priya & Family", trip: "Kerala Backwaters", quote: "Smooth booking, beautiful stays and unforgettable memories.", avatar: "https://i.pravatar.cc/120?img=32" },
];
