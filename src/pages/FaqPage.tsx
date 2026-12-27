import { NavLink } from 'react-router-dom';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import HeroBanner from '@/components/ui/HeroBanner';
import { SEOHead, FAQSchema } from '@/components/seo';
import { PageSection, ContactCTA } from '@/components/layout';
import { FAQ_SECTIONS } from '@/data/faqs';

export default function FaqPage() {
  return (
    <div className="w-full min-h-dvh bg-surface-subtle">
      <SEOHead pageKey="faq" />
      <FAQSchema />

      <HeroBanner
        variant="narrow"
        title={<>Common <span className="underline decoration-accent decoration-4 underline-offset-8">Questions</span></>}
        icon={<HelpCircle size={32} aria-hidden="true" />}
      />

      <PageSection>
        <div className="mx-auto max-w-4xl space-y-10">
          {FAQ_SECTIONS.map(section => (
            <section key={section.title}>
              <h2 className="mb-4 text-2xl font-bold lg:text-3xl text-brand">{section.title}</h2>
              <div className="grid gap-6">
                {section.items.map(({ question, answer, link }) => (
                  <Disclosure key={question} as="div" className="overflow-hidden card-elevated">
                    <DisclosureButton className="group flex w-full items-center justify-between p-6 text-left transition-colors duration-200 hover:bg-brand-muted/5">
                      <span className="pr-4 text-lg font-bold lg:text-xl text-brand group-hover:text-brand-hover">
                        {question}
                      </span>
                      <ChevronDown
                        className="w-6 h-6 text-brand transition-transform duration-200 shrink-0 group-hover:text-brand-hover group-data-open:rotate-180"
                        aria-hidden="true"
                      />
                    </DisclosureButton>
                    <DisclosurePanel className="p-6 pt-0 bg-surface-base">
                      <p className="py-2 pl-6 text-lg leading-relaxed text-fg-base border-l-4 border-brand">
                        {answer}
                        {link && (
                          <> <NavLink to={link.href} className="font-bold underline rounded text-brand hover:text-accent-fg">{link.label}</NavLink>.</>
                        )}
                      </p>
                    </DisclosurePanel>
                  </Disclosure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </PageSection>

      <PageSection variant="gradient">
        <ContactCTA />
      </PageSection>
    </div>
  );
}
