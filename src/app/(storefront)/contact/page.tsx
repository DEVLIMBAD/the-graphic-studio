import ContactForm from "@/components/storefront/ContactForm";
import { Phone, Mail, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact Us | The Graphic Studio",
  description:
    "Get in touch with The Graphic Studio for questions about orders, custom design projects, or anything else.",
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-14">
      <p className="eyebrow mb-3">Get in Touch</p>
      <h1 className="font-[var(--font-display)] text-4xl md:text-5xl mb-4">
        Contact Us
      </h1>
      <p className="text-[var(--color-paper)]/65 max-w-xl mb-12">
        Questions about an order, a custom project, or anything else —
        we'd love to hear from you.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        <div className="space-y-8">
          <div>
            <p className="eyebrow mb-3 !text-[11px]">Reach Us Directly</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[var(--color-gold)] mt-0.5" />
                <div>
                  <p className="text-sm text-[var(--color-paper)]">+91 00000 00000</p>
                  <p className="text-xs text-[var(--color-bronze)]">Mon–Sat, 10am–7pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-[var(--color-gold)] mt-0.5" />
                <p className="text-sm text-[var(--color-paper)]">
                  hello@thegraphicstudio.com
                </p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[var(--color-gold)] mt-0.5" />
                <p className="text-sm text-[var(--color-paper)]">
                  Ahmedabad, Gujarat, India
                </p>
              </li>
            </ul>
          </div>

          <div className="border-t border-[var(--color-hairline)] pt-8">
            <p className="text-sm text-[var(--color-paper)]/65 leading-relaxed">
              Looking for a custom design quote instead?{" "}
              <a
                href="/request-quote"
                className="text-[var(--color-gold)] border-b border-[var(--color-gold)]/40 hover:border-[var(--color-gold)]"
              >
                Use our quote request form
              </a>{" "}
              for a faster response.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
