import type { SiteLocale } from '@/lib/i18n/locales';

export type AccordionFaqItem = {
    question: string;
    answer: string;
};

/**
 * Shared server-rendered FAQ section emitting both visible `<details>` Q&A
 * blocks (with zero `<li>` elements) and matching `FAQPage` JSON-LD.
 */
export default function FaqAccordionSection({
    id,
    heading,
    faqs,
    locale,
    schemaId,
    className = 'mt-8 max-w-[75ch] border-t border-line pt-8',
}: {
    id: string;
    heading: string;
    faqs: readonly AccordionFaqItem[];
    locale: SiteLocale;
    schemaId?: string;
    className?: string;
}) {
    if (!faqs.length) return null;

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return (
        <section aria-labelledby={id} className={className}>
            <script
                id={schemaId}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replaceAll('<', '\\u003c') }}
            />
            <h2 id={id} className="section-heading">{heading}</h2>
            <div className="mt-5 divide-y divide-line border-y border-line">
                {faqs.map(faq => (
                    <details key={faq.question} className="group py-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold leading-7 text-ink">
                            <span>{faq.question}</span>
                            <span aria-hidden="true" className="text-xl font-normal leading-none text-muted transition-transform group-open:rotate-45">+</span>
                        </summary>
                        <p className="mt-3 max-w-[70ch] text-base leading-7 text-muted">{faq.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
