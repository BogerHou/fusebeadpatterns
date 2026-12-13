import type { SiteLocale } from '@/lib/i18n/locales';
import { loomMakerGuide } from '@/lib/bead-loom/maker-guide';
import FaqAccordionSection from '@/components/layout/FaqAccordionSection';

export default function LoomMakerGuideSection({ locale }: { locale: SiteLocale }) {
    const copy = loomMakerGuide[locale];

    return (
        <>
            <section aria-labelledby="loom-bead-comparison" className="mt-10 max-w-[75ch] border-t border-line pt-8">
                <h2 id="loom-bead-comparison" className="font-display text-2xl font-semibold text-ink">{copy.compareHeading}</h2>
                <div
                    role="region"
                    aria-label={copy.tableCaption}
                    tabIndex={0}
                    className="mt-4 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28614e]"
                >
                    <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-6 text-muted sm:text-base sm:leading-7">
                        <caption className="pb-3 text-left text-sm leading-6 text-muted">
                            {copy.tableCaption}
                        </caption>
                        <thead>
                            <tr className="border-y border-line bg-[#f2f4ed]">
                                {copy.headers.map(header => (
                                    <th key={header} scope="col" className="px-3 py-3 font-semibold text-ink">
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {copy.rows.map(row => (
                                <tr key={row.label} className="border-b border-line align-top">
                                    <th scope="row" className="px-3 py-3 font-semibold text-ink">
                                        {row.label}
                                    </th>
                                    {row.cells.map((cell, index) => (
                                        <td key={index} className="px-3 py-3">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
            <FaqAccordionSection
                id="loom-maker-faq-heading"
                heading={copy.faqHeading}
                faqs={copy.faqs}
                locale={locale}
                className="mt-10 max-w-[75ch] border-t border-line pt-8"
            />
        </>
    );
}
