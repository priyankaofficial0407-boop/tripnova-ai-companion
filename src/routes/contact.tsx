import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, CheckCircle2 } from "lucide-react";
import { PageShell } from "../components/site/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — TripNova" },
      { name: "description", content: "Get in touch with TripNova — phone, email, address, and social media." },
      { property: "og:title", content: "Contact TripNova" },
      { property: "og:description", content: "We'd love to hear from you." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState<{ [k: string]: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const nx: typeof err = {};
    if (form.name.trim().length < 2) nx.name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nx.email = "Enter a valid email";
    if (form.message.trim().length < 5) nx.message = "Say a bit more";
    setErr(nx);
    if (Object.keys(nx).length) return;
    setSent(true);
  };

  return (
    <PageShell title="Contact Us" subtitle="Questions, ideas or just planning out loud? We'd love to help." image="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1600&q=80">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold">Reach us directly</h2>
          <p className="mt-2 text-muted-foreground text-sm">Our travel consultants are online 24/7.</p>
          <ul className="mt-6 space-y-4">
            <ContactItem Icon={Phone} label="Phone" value="+91 98765 43210" />
            <ContactItem Icon={Mail} label="Email" value="hello@tripnova.com" />
            <ContactItem Icon={MapPin} label="Address" value="42 Skyline Avenue, Bengaluru, India" />
          </ul>
          <div className="mt-6 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="p-2.5 rounded-lg bg-card border border-border hover:text-primary hover:border-primary transition-smooth">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-2xl overflow-hidden border border-border shadow-card">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Bengaluru&output=embed"
              className="w-full h-64"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={submit} className="p-8 rounded-3xl bg-card border border-border shadow-card space-y-4">
          {sent ? (
            <div className="text-center py-10 animate-fade-in-up">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary grid place-items-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">Message sent!</h3>
              <p className="mt-1 text-sm text-muted-foreground">We'll reply within 24 hours.</p>
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl font-bold">Send a message</h2>
              <label className="block">
                <span className="text-sm font-medium">Name</span>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 w-full px-3 py-2.5 rounded-lg bg-muted border border-transparent focus:border-primary outline-none text-sm" />
                {err.name && <span className="text-xs text-destructive">{err.name}</span>}
              </label>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 w-full px-3 py-2.5 rounded-lg bg-muted border border-transparent focus:border-primary outline-none text-sm" />
                {err.email && <span className="text-xs text-destructive">{err.email}</span>}
              </label>
              <label className="block">
                <span className="text-sm font-medium">Message</span>
                <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 w-full px-3 py-2.5 rounded-lg bg-muted border border-transparent focus:border-primary outline-none text-sm" />
                {err.message && <span className="text-xs text-destructive">{err.message}</span>}
              </label>
              <button className="w-full px-5 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-95 transition-smooth">
                Send Message
              </button>
            </>
          )}
        </form>
      </div>
    </PageShell>
  );
}

function ContactItem({ Icon, label, value }: { Icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
        <Icon className="w-5 h-5" />
      </span>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </li>
  );
}
