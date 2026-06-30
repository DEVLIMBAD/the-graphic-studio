import Button from "@/components/ui/Button";
import { Sparkles, Users, Clock, Award } from "lucide-react";

export const metadata = {
  title: "About Us | The Graphic Studio",
  description:
    "The Graphic Studio designs Kankotri, wedding cards, invitations, and brand identities — built around the belief that first impressions deserve real craft.",
};

const VALUES = [
  {
    icon: Sparkles,
    title: "Designed, Not Templated",
    detail:
      "Every custom project starts from a blank page, shaped around your story rather than a one-size-fits-all template.",
  },
  {
    icon: Users,
    title: "A Real Conversation",
    detail:
      "We listen first. Colors, traditions, family details — the things that make your day yours guide every design decision.",
  },
  {
    icon: Clock,
    title: "Built to Deadline",
    detail:
      "Weddings and launches don't wait. We plan our process around your dates, with proofs sent early enough to make changes.",
  },
  {
    icon: Award,
    title: "Print-Ready Craft",
    detail:
      "From foil finishes to file formats, our designs are built with production in mind from the very first sketch.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-[var(--color-hairline)]">
        <div className="max-w-4xl mx-auto px-5 md:px-8 py-20 text-center">
          <p className="eyebrow mb-4">Our Story</p>
          <h1 className="font-[var(--font-display)] text-4xl md:text-5xl mb-6">
            We Believe First Impressions Deserve Real Craft
          </h1>
          <p className="text-[var(--color-paper)]/70 text-lg leading-relaxed max-w-2xl mx-auto">
            The Graphic Studio began with a simple frustration: most wedding
            cards and brand identities felt mass-produced, even when they
            weren't supposed to be. We set out to build a studio where every
            Kankotri, invitation, and logo gets the same attention a couture
            designer gives a wedding dress — considered, personal, and made
            to be remembered.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 md:px-8 py-16">
        <p className="eyebrow mb-3 text-center">What Drives Us</p>
        <h2 className="font-[var(--font-display)] text-3xl mb-12 text-center">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-hairline)]">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-[var(--color-surface)] p-7">
              <v.icon size={24} strokeWidth={1.3} className="text-[var(--color-gold)] mb-4" />
              <h3 className="font-medium text-[var(--color-paper)] mb-2">{v.title}</h3>
              <p className="text-sm text-[var(--color-paper)]/65 leading-relaxed">
                {v.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-surface)] border-y border-[var(--color-hairline)] py-16">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-[var(--font-display)] text-3xl mb-5">
            Ready to Begin Yours?
          </h2>
          <p className="text-[var(--color-paper)]/65 mb-8 max-w-xl mx-auto">
            Whether you're browsing our ready-made collection or starting
            from scratch with a custom design, we're here to make sure it
            feels like you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/shop">Browse the Collection</Button>
            <Button href="/request-quote" variant="outline">
              Start a Custom Project
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
