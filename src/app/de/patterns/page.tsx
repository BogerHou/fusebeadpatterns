import LocalizedPatternCatalog from '@/components/patterns/LocalizedPatternCatalog';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import { patternLanguageAlternates } from '@/lib/i18n/metadata';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getPatternById } from '@/lib/patterns/catalog';
import germanPatterns from '@/lib/patterns/german.json';
import PatternQuickDownloads from '@/components/patterns/PatternQuickDownloads';
import PatternLibraryHelp from '@/components/patterns/PatternLibraryHelp';
import { localizedLibraryMetadata, patternLibraryCount } from '@/lib/patterns/library-overview';
import { getLocalizedPatternGrid } from '@/lib/patterns/localized-download';

const { title, description } = localizedLibraryMetadata.de;
const preview = '/patterns/pokemon-pikachu-gen5/preview.png';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/de/patterns', languages: patternLanguageAlternates() },
    openGraph: {
        title, description, locale: 'de_DE', type: 'website',
        url: 'https://fusebeadpatterns.art/de/patterns',
        siteName: 'Fuse Bead Patterns',
        images: [{ url: preview, width: 580, height: 580, alt: 'Pikachu als Bügelperlen-Vorlage' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [preview] },
};

export default function GermanPatternsPage() {
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Kostenlose Bügelperlen-Vorlagen',
        description,
        url: 'https://fusebeadpatterns.art/de/patterns',
        inLanguage: 'de',
    };
    return (
        <>
            <SiteHeader locale="de" active="patterns" pathname="/de/patterns" />
            <main id="main-content" tabIndex={-1} className="page-shell pattern-index flex-1">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll('<', '\\u003c') }} />
                <Breadcrumbs label="Brotkrümelnavigation" items={[{ label: 'Startseite', href: '/de' }, { label: 'Alle Vorlagen', href: '/de/patterns' }]} />
                <h1 className="page-heading leading-snug">Kostenlose Bügelperlen-Vorlagen</h1>
                <p className="mt-4 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                    Wähle aus {patternLibraryCount} kostenlosen Motiven. Suche nach einer Figur oder filtere nach einem Thema. Jede Detailseite bietet ein deutsches PDF, die Farben und den deutschen Editor zum Bearbeiten.
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                    Du suchst Hama-Farbnummern? Hier findest du <Link href="/de/hama-perlen-vorlagen" className="text-link">sechs Hama-Midi-Vorlagen als deutsche PDFs</Link>, darunter Fußball, Halloween- und Weihnachtsmotive.
                </p>
                <LocalizedPatternCatalog locale="de" />
                <PatternQuickDownloads id="vorlagen" summary={`PDF-Schnellzugriff: ${germanPatterns.patterns.length} Pokémon-Vorlagen`}>
                <section aria-labelledby="pokemon-heading">
                    <h2 id="pokemon-heading" className="mb-6 text-xl font-semibold leading-relaxed sm:text-2xl">Pokémon-Vorlagen zum Ausdrucken</h2>
                    <p className="mb-6 max-w-3xl text-sm leading-7 text-muted">Diese Auswahl bietet direkte Downloads mit Perler-Midi-Farbnummern. Alle anderen Motive findest du in der Sammlung oben; dort öffnet jedes Bild seine Detailseite mit PDF und Editor.</p>
                    <div className="pattern-grid">
                        {germanPatterns.patterns.map(({ id, name }) => {
                            const pattern = getPatternById(id);
                            if (!pattern) throw new Error(`German library pattern is missing: ${id}`);
                            const grid = getLocalizedPatternGrid(pattern, 'de');
                            return (
                                <article key={id} className="pattern-card" data-pattern-card={id} aria-labelledby={`${id}-title`}>
                                    <a href={grid.href} hrefLang={grid.language} target="_blank" rel="noopener" className="block rounded-[10px]" aria-label={`${name}: Rasterbild vergrößern (neuer Tab)`}>
                                        <div className="pattern-art">
                                            <Image src={pattern.assets.preview} alt={`${name} als Bügelperlen-Vorlage`} width={580} height={580} unoptimized />
                                        </div>
                                    </a>
                                    <div className="pattern-card-title"><h3 id={`${id}-title`}>{name}</h3></div>
                                    <div className="flex flex-wrap gap-x-4">
                                        <a href={`/patterns-de/${id}/pattern.pdf`} download={`${id}-de.pdf`} className="text-link underline decoration-line underline-offset-4 hover:decoration-accent"
                                            aria-label={`${name}: deutsches PDF herunterladen`}
                                            data-pattern-event="pattern_download" data-pattern-id={id} data-pattern-palette="perler" data-pattern-entry="patterns" data-pattern-format="pdf">
                                            PDF (Deutsch)<span aria-hidden="true">↓</span>
                                        </a>
                                        <a href={grid.href} hrefLang={grid.language} download={`${id}-grid.png`} className="text-link underline decoration-line underline-offset-4 hover:decoration-accent"
                                            aria-label={`${name}: Rasterbild als PNG herunterladen`}
                                            data-pattern-event="pattern_download" data-pattern-id={id} data-pattern-palette="perler" data-pattern-entry="patterns" data-pattern-format="grid_png">
                                            PNG<span aria-hidden="true">↓</span>
                                        </a>
                                    </div>
                                    <Link href={`/de/editor?pattern=${encodeURIComponent(id)}`} prefetch={false} className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
                                        aria-label={`${name}: Vorlage bearbeiten`} data-pattern-event="pattern_editor_open" data-pattern-id={id} data-pattern-palette="perler" data-pattern-entry="patterns">
                                        Bearbeiten
                                    </Link>
                                    <br />
                                    <Link href={`/de/patterns/${pattern.slug}`} hrefLang="de" prefetch={false} className="inline-flex min-h-11 items-center text-xs text-muted underline underline-offset-4 hover:text-accent">
                                        Details und Quelle
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </section>
                </PatternQuickDownloads>
                <PatternLibraryHelp locale="de" quickDownloadHref="#vorlagen" />
                <section aria-labelledby="questions-heading" className="mt-12 max-w-3xl">
                    <h2 id="questions-heading" className="text-2xl font-semibold leading-relaxed">Häufige Fragen</h2>
                    <div className="mt-5 divide-y divide-line border-y border-line">
                        <details className="py-4">
                            <summary className="min-h-11 cursor-pointer py-2 font-semibold">Sind die Vorlagen kostenlos?</summary>
                            <p className="mt-2 pb-2 leading-8 text-muted">Ja. Alle {patternLibraryCount} Vorlagen bieten ein kostenloses PDF und ein Rasterbild auf ihrer Detailseite. Für die Pokémon-Auswahl im PDF-Schnellzugriff sind die Dateien auch direkt auf dieser Seite verfügbar. Du brauchst kein Konto.</p>
                        </details>
                        <details className="py-4">
                            <summary className="min-h-11 cursor-pointer py-2 font-semibold">Kann ich Hama-Perlen verwenden?</summary>
                            <p className="mt-2 pb-2 leading-8 text-muted">
                                Die Farbnummern dieser PDFs gehören zu Perler, nicht zu Hama. Prüfe deine verfügbaren Farben oder passe die Palette im deutschen Editor an. Die <Link href="/de/guides/perler-to-hama-artkal" className="text-link">Anleitung zum Markenwechsel</Link> erklärt den Ablauf.
                                {' '}Für andere Motive mit bereits vorbereiteten Hama-Farbnummern gibt es unsere <Link href="/de/hama-perlen-vorlagen" className="text-link">kostenlosen Hama-Midi-PDFs</Link>.
                            </p>
                        </details>
                        <details className="py-4">
                            <summary className="min-h-11 cursor-pointer py-2 font-semibold">Wie mache ich aus einem eigenen Bild eine Vorlage?</summary>
                            <p className="mt-2 pb-2 leading-8 text-muted">
                                Im <Link href="/de" className="text-link">Bügelperlen-Generator</Link> kannst du ein eigenes Bild öffnen, die Größe und Marke wählen und das Ergebnis bearbeiten. Für die fertigen Vorlagen auf dieser Seite brauchst du den Konverter nicht.
                            </p>
                        </details>
                    </div>
                </section>
            </main>
            <SiteFooter locale="de" active="patterns" pathname="/de/patterns" />
        </>
    );
}
