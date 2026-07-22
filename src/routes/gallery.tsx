import { createFileRoute } from "@tanstack/react-router";
import { galleryImages } from "../lib/travel-data";
import { PageShell } from "../components/site/PageShell";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — TripNova" },
      { name: "description", content: "A visual journey through the world's most stunning destinations captured by TripNova travellers." },
      { property: "og:title", content: "Gallery — TripNova" },
      { property: "og:description", content: "A visual journey around the world." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <PageShell title="Travel Gallery" subtitle="Snapshots from the world's most beautiful corners." image="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1600&q=80">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {galleryImages.map((src, i) => (
          <div key={i} className="rounded-2xl overflow-hidden zoom-img break-inside-avoid shadow-card">
            <img src={src} alt={`Travel ${i + 1}`} className="w-full h-auto object-cover" loading="lazy" />
          </div>
        ))}
      </div>
    </PageShell>
  );
}
