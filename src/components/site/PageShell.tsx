import type { ReactNode } from "react";

export function PageShell({
  title,
  subtitle,
  children,
  image = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  image?: string;
}) {
  return (
    <div className="pt-16">
      <section className="relative h-[38vh] min-h-[280px] flex items-end overflow-hidden">
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-10 animate-fade-in-up">
          <h1 className="font-display text-4xl md:text-5xl font-bold">{title}</h1>
          {subtitle && <p className="mt-2 text-muted-foreground max-w-2xl">{subtitle}</p>}
        </div>
      </section>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">{children}</main>
    </div>
  );
}
