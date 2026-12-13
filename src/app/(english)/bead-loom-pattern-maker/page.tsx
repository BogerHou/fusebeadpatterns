import type { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import LoomWorkspace from '@/components/bead-loom/LoomWorkspace';
import LoomMakerGuideSection from '@/components/bead-loom/LoomMakerGuideSection';
import { getLoomLocaleBundle } from '@/lib/bead-loom/messages';
import { loomLanguageAlternates } from '@/lib/i18n/metadata';
import { loomPatternLibraryContent } from '@/lib/bead-loom/pattern-library-content';
import { localeRoutes } from '@/lib/i18n/routes';

const title = 'Free Bead Loom Pattern Maker — PDF & Row Instructions';
const description = 'Make a bead loom pattern with your own colors. Draw or convert an image, count beads, and save a lettered A4 or US Letter PDF, PNG or editable project.';
const pageUrl = 'https://fusebeadpatterns.art/bead-loom-pattern-maker';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/bead-loom-pattern-maker', languages: loomLanguageAlternates },
    openGraph: {
        title,
        description,
        url: pageUrl,
        locale: 'en_US',
        siteName: 'Fuse Bead Patterns',
        type: 'website',
        images: ['/opengraph-image.png'],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.png'] },
};

const applicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bead Loom Pattern Maker',
    description,
    url: pageUrl,
    inLanguage: 'en',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function BeadLoomPage() {
    return <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationSchema).replace(/</g, '\\u003c') }} />
        <SiteHeader pathname="/bead-loom-pattern-maker" />
        <main id="main-content" tabIndex={-1} className="page-shell flex-1">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Bead Loom Pattern Maker', href: '/bead-loom-pattern-maker' }]} />
            <h1 className="page-heading">Bead Loom Pattern Maker</h1>
            <p className="mt-4 max-w-[70ch] text-base leading-7 text-[#59685d]">Make a free bead loom pattern with your own colors. Draw or start from an image, then download a lettered PDF, chart PNG and row-by-row instructions. No account needed.</p>
            <p className="mt-3"><a href={localeRoutes.en.beadLoomPatterns} className="text-link">{loomPatternLibraryContent.en.libraryLink}</a></p>
            <LoomWorkspace bundle={getLoomLocaleBundle('en')} />
            <section className="mt-10 max-w-[75ch] border-t border-[#d9ded5] pt-8 text-base leading-7 text-[#59685d]" aria-labelledby="loom-help">
                <h2 id="loom-help" className="font-display text-2xl font-semibold text-[#243e36]">Plan the chart around your beads</h2>
                <ol className="mt-4 list-decimal space-y-3 pl-5">
                    <li>Choose the number of beads across and the number of rows. For the bead shape, divide the measured width of one bead space by the measured height of one row in a sample. This changes the chart shape and how an image is fitted.</li>
                    <li>Add the colors you actually have. The starting colors are an editable example palette. Names and bead codes are your own labels; image matching uses screen RGB colors, not an official brand color catalogue.</li>
                    <li>Pick a starting corner and whether successive rows alternate direction. Row 1 starts at that corner. Columns always count from the left of the chart. Letters identify colors even when printed in black and white.</li>
                    <li>Check the chart and row instructions, then export A4 or US Letter. Each cell is one bead, including the background. Counts exclude spare beads, thread and finishing materials.</li>
                </ol>
                <p className="mt-5">This tool makes filled rectangular charts for loom beadwork. It does not create peyote, brick-stitch or fuse-bead patterns. The PDF is a reading chart, not a life-size template. Bead finish, thread tension and weaving method affect the result; measure a sample and follow your loom instructions.</p>
                <p className="mt-5">Images and projects are processed in your browser. “Save project” keeps only the chart, palette and reading settings. “Save full workspace” also keeps the original image, undo/redo history and unapplied settings. Download the file you need before leaving; your work is not saved automatically.</p>
            </section>
            <LoomMakerGuideSection locale="en" />
        </main>
        <SiteFooter active="bead-loom" pathname="/bead-loom-pattern-maker" description="Create a bead loom chart with your own palette, check the row instructions, and save a printable chart and editable project from your browser." />
    </>;
}
