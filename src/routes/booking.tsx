import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Copy, Loader2 } from "lucide-react";
import { destinations, packages } from "../lib/travel-data";
import { PageShell } from "../components/site/PageShell";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book Your Trip — TripNova" },
      { name: "description", content: "Submit your travel booking request with TripNova and get a confirmed Booking ID in 24 hours." },
      { property: "og:title", content: "Book Your Trip — TripNova" },
      { property: "og:description", content: "Fill in your details — we'll take care of the rest." },
    ],
  }),
  component: BookingPage,
});

type Form = {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  packageId: string;
  travellers: number;
  travelDate: string;
  request: string;
};

const initial: Form = {
  fullName: "", email: "", phone: "", destination: "", packageId: "", travellers: 2, travelDate: "", request: "",
};

function BookingPage() {
  const [form, setForm] = useState<Form>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const update = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: typeof errors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) e.fullName = "Please enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!/^[0-9+\-\s()]{8,15}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.destination) e.destination = "Choose a destination";
    if (!form.packageId) e.packageId = "Choose a package";
    if (form.travellers < 1) e.travellers = "At least 1 traveller";
    if (!form.travelDate) e.travelDate = "Pick a travel date";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (evt: React.FormEvent) => {
    evt.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      const id = "TN" + Math.floor(10000 + Math.random() * 90000);
      const record = { id, ...form, createdAt: new Date().toISOString(), status: "Booking Request Submitted" };
      try {
        const existing = JSON.parse(localStorage.getItem("tn-bookings") || "[]");
        localStorage.setItem("tn-bookings", JSON.stringify([record, ...existing]));
      } catch { /* ignore */ }
      setBookingId(id);
      setSubmitting(false);
    }, 900);
  };

  if (bookingId) {
    return (
      <PageShell title="Booking Confirmed" subtitle="Your travel dream is on its way ✈️" image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80">
        <div className="max-w-lg mx-auto text-center p-10 rounded-3xl bg-card border border-border shadow-elegant animate-fade-in-up">
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary grid place-items-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold">Booking Request Submitted</h2>
          <p className="mt-2 text-muted-foreground text-sm">We've received your details. Our team will confirm within 24 hours.</p>

          <div className="mt-6 p-5 rounded-2xl bg-muted flex items-center justify-between">
            <div className="text-left">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Booking ID</div>
              <div className="font-display text-2xl font-bold text-primary">{bookingId}</div>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(bookingId)}
              className="p-2 rounded-lg hover:bg-card"
              aria-label="Copy booking ID"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-6 flex gap-3 justify-center">
            <button onClick={() => { setForm(initial); setBookingId(null); }} className="px-5 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold">
              New Booking
            </button>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell title="Book Your Trip" subtitle="Tell us about your ideal journey — we'll design it around you." image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80">
      <form onSubmit={submit} className="max-w-3xl mx-auto grid gap-4 p-8 rounded-3xl bg-card border border-border shadow-card md:grid-cols-2">
        <Field label="Full Name" error={errors.fullName}>
          <input value={form.fullName} onChange={(e) => update("fullName", e.target.value)} className={inputCls} placeholder="Aarav Sharma" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} placeholder="you@example.com" />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} placeholder="+91 98765 43210" />
        </Field>
        <Field label="Number of Travellers" error={errors.travellers}>
          <input type="number" min={1} value={form.travellers} onChange={(e) => update("travellers", Number(e.target.value))} className={inputCls} />
        </Field>
        <Field label="Destination" error={errors.destination}>
          <select value={form.destination} onChange={(e) => update("destination", e.target.value)} className={inputCls}>
            <option value="">Select destination</option>
            {destinations.map((d) => <option key={d.id} value={d.name}>{d.name}, {d.country}</option>)}
          </select>
        </Field>
        <Field label="Package" error={errors.packageId}>
          <select value={form.packageId} onChange={(e) => update("packageId", e.target.value)} className={inputCls}>
            <option value="">Select package</option>
            {packages.map((p) => <option key={p.id} value={p.id}>{p.title} — ₹{p.price.toLocaleString()}</option>)}
          </select>
        </Field>
        <Field label="Travel Date" error={errors.travelDate}>
          <input type="date" value={form.travelDate} onChange={(e) => update("travelDate", e.target.value)} className={inputCls} />
        </Field>
        <Field label="Special Request" className="md:col-span-2">
          <textarea value={form.request} onChange={(e) => update("request", e.target.value)} rows={4} className={inputCls} placeholder="Dietary needs, accessibility, celebrations..." />
        </Field>
        <div className="md:col-span-2">
          <button
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:opacity-95 transition-smooth disabled:opacity-70"
          >
            {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : "Submit Booking"}
          </button>
        </div>
      </form>
    </PageShell>
  );
}

const inputCls = "w-full px-3 py-2.5 rounded-lg bg-muted border border-transparent focus:border-primary focus:outline-none text-sm";

function Field({ label, error, children, className = "" }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
