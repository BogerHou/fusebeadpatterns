import type { SiteLocale } from '@/lib/i18n/locales';
import { getGuideFaqs, guideFaqHeading } from '@/lib/guides/faqs';

export default function GuideFaqSection({ slug, locale = 'en' }: { slug: string; locale?: SiteLocale }) {
    const faqs = getGuideFaqs(slug, locale);
    if (!faqs.length) return null;

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return (
        <section aria-labelledby="guide-faq-heading" className="mt-12 border-t border-[#d9ded5] pt-8 sm:mt-16 sm:pt-10">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
            <h2 id="guide-faq-heading" className="section-heading">
                {guideFaqHeading[locale]}
            </h2>
            <div className="mt-5 divide-y divide-[#d9ded5] border-y border-[#d9ded5]">
                {faqs.map((faq) => (
                    <details key={faq.question} className="group py-4">
                        <summary className="cursor-pointer list-none font-semibold leading-7 text-[#243e36] flex items-center justify-between gap-4">
                            <span>{faq.question}</span>
                            <span aria-hidden="true" className="text-xl leading-none font-normal text-[#59685d] group-open:rotate-45 transition-transform">+</span>
                        </summary>
                        <p className="mt-3 max-w-[70ch] text-base leading-7 text-[#43564d]">
                            {faq.answer}
                        </p>
                    </details>
                ))}
            </div>
        </section>
    );
}
