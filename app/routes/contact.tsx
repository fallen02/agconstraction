import type { Route } from "./+types/contact";
import ContactSection from "../../components/ContactSection";
import PageHero from "../../components/PageHero";
import FaqSection from "../../components/FaqSection";
import { SectionHeading } from "../../components/ui";
import {
  contactCards,
  contactPageHero,
  contactPageMeta,
  contactQuickHeader,
} from "../../data/contacts";

export function meta({}: Route.MetaArgs) {
  return [
    { title: contactPageMeta.title },
    {
      name: "description",
      content: contactPageMeta.description,
    },
  ];
}

export default function ContactPage() {
  return (
    <div className="w-full">
      <PageHero
        title={contactPageHero.title}
        breadcrumb={contactPageHero.breadcrumb}
        eyebrow={contactPageHero.eyebrow}
        subtitle={contactPageHero.subtitle}
        highlights={contactPageHero.highlights}
        image={contactPageHero.image}
      />

      <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag={contactQuickHeader.tag}
            title={contactQuickHeader.title}
            subtitle={contactQuickHeader.subtitle}
            className="mb-14"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-accent-blue border border-accent-border rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-secondary mb-2">
                    {card.title}
                  </h3>
                  <div className="text-sm font-semibold text-secondary">
                    {card.line1}
                  </div>
                  {card.line2 && (
                    <div className="text-sm text-slate-500 mb-2">
                      {card.line2}
                    </div>
                  )}
                  <div className="text-xs text-slate-400 font-medium mt-1">
                    {card.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection />

      <FaqSection />
    </div>
  );
}
