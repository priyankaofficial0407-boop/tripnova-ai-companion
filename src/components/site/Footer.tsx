import { Link } from "@tanstack/react-router";
import { Plane, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-primary">
              <Plane className="w-5 h-5 text-primary-foreground" />
            </span>
            <span className="font-display font-bold text-lg">
              Trip<span className="text-primary">Nova</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Crafting unforgettable journeys across the world since 2015.
          </p>
          <div className="mt-4 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="p-2 rounded-lg bg-card border border-border hover:text-primary hover:border-primary transition-smooth">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/destinations" className="hover:text-primary">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-primary">Tour Packages</Link></li>
            <li><Link to="/hotels" className="hover:text-primary">Hotels</Link></li>
            <li><Link to="/gallery" className="hover:text-primary">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link to="/booking" className="hover:text-primary">Book a Trip</Link></li>
            <li><Link to="/explore" className="hover:text-primary">Travel Guides</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-3">Get in Touch</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> hello@tripnova.com</li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-primary mt-0.5" /> 42 Skyline Avenue, Bengaluru, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TripNova. Crafted with care for travellers.
      </div>
    </footer>
  );
}
