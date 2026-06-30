import { notFound } from "next/navigation";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import type { Metadata } from "next";
import {
  BookOpen,
  Heart,
  Mail,
  CreditCard,
  PenTool,
  Palette,
  Printer,
  Check,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  BookOpen,
  Heart,
  Mail,
  CreditCard,
  PenTool,
  Palette,
  Printer,
};

// What the process looks like — same for every custom service, since the
// studio's workflow doesn't change based on what's being designed.
const PROCESS_STEPS = [
  {
    title: "Tell us your vision",
    detail: "Share your story, brand, or event details through our quote form.",
  },
  {
    title: "We design a concept",
    detail: "Our team puts together an initial concept based on your brief.",
  },
  {
    title: "Refine together",
    detail: "We revise based on your feedback until it feels exactly right.",
  },
  {
    title: "Final files & print",
    detail: "You receive print-ready files, or we handle printing and shipping.",
  },
];

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | The Graphic Studio" };
  return {
    title: `${service.title} | The Graphic Studio`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = ICONS[service.icon] ?? PenTool;
  const otherServices = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <div>
      <section className="border-b border-[var(--color-hairline)]">
        <div className="max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-20">
          <nav className="text-xs text-[var(--color-bronze)] mb-8 flex items-center gap-2">
            <Link href="/services" className="hover:text-[var(--color-gold)]">
              Services
            </Link>
            <span>/</span>
            <span className="text-[var(--color-paper)]/60">{service.title}</span>
          </nav>

          <Icon size={32} strokeWidth={1.3} className="text-[var(--color-gold)] mb-6" />
          <h1 className="font-[var(--font-display)] text-4xl md:text-5xl mb-5 max-w-2xl">
            {service.title}
          </h1>
          <p className="text-[var(--color-paper)]/70 leading-relaxed max-w-xl text-lg mb-9">
            {service.longDescription}
          </p>
          <Button href={`/request-quote?service=${service.slug}`}>
            Request a Quote for {service.title}
          </Button>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 md:px-8 py-16">
        <p className="eyebrow mb-3">How It Works</p>
        <h2 className="font-[var(--font-display)] text-3xl mb-10">Our Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <div className="w-9 h-9 rounded-full border border-[var(--color-gold)]/50 flex items-center justify-center flex-shrink-0">
                <span className="text-[var(--color-gold)] text-sm font-medium">
                  {i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-medium text-[var(--color-paper)] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-paper)]/65 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-surface)] border-y border-[var(--color-hairline)] py-16">
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <div className="flex flex-wrap gap-6">
            {[
              "No fixed templates — every design starts fresh",
              "Unlimited revisions within the agreed scope",
              "Print-ready files in every format you need",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 flex-1 min-w-[220px]">
                <Check size={16} className="text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--color-paper)]/75">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 md:px-8 py-16">
        <p className="eyebrow mb-3">Explore More</p>
        <h2 className="font-[var(--font-display)] text-2xl mb-8">Other Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {otherServices.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="facet-corner relative block bg-[var(--color-surface)] border border-[var(--color-hairline)] p-6 hover:bg-[var(--color-surface-2)] transition-colors"
            >
              <h3 className="font-[var(--font-display)] text-lg mb-1.5">{s.title}</h3>
              <p className="text-xs text-[var(--color-paper)]/60">{s.shortDescription}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
