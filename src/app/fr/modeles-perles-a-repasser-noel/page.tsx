import { patternLanguageAlternates } from '@/lib/i18n/metadata';
import PatternSectionNav from '@/components/patterns/PatternSectionNav';
import { topicMessages } from '@/lib/patterns/section-messages';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getPatternById } from '@/lib/patterns/catalog';
import { getLocalizedPatternPdf, getLocalizedPatternLetterPdf, getLocalizedPatternGrid } from '@/lib/patterns/localized-download';
import { getLocalizedPatternName, localizePatternNote } from '@/lib/patterns/localized-content';
import selection from '@/lib/patterns/french-christmas.json';

const path = '/fr/modeles-perles-a-repasser-noel';
const title = 'Perles à repasser de Noël : 3 modèles gratuits en PDF';
const description = 'Sapin, bonhomme de neige et pain d’épices : 3 modèles de Noël en perles à repasser. PDF A4 en français, grilles PNG et couleurs Perler, sans compte.';
const preview = '/patterns/original-christmas-tree/preview.png';
const selected = selection.patterns.map((local) => {
    const pattern = getPatternById(local.id);
    if (!pattern) throw new Error(`French Christmas pattern is missing: ${local.id}`);
    return { ...pattern, ...local };
});
const additionalPatterns = ['original-santa-hat', 'original-christmas-stocking', 'original-snowflake', 'original-christmas-bauble-ornament'].map(id => {
    const pattern = getPatternById(id);
    if (!pattern) throw new Error(`Additional French Christmas pattern is missing: ${id}`);
    return pattern;
});
const allPatterns = [...selected, ...additionalPatterns.map(pattern => ({ ...pattern, name: getLocalizedPatternName(pattern, 'fr') }))];
const collectionDescription = 'Trois modèles principaux : un sapin, un bonhomme de neige et un bonhomme en pain d’épices. Quatre autres motifs complètent la sélection : un bonnet de Noël, une chaussette de Noël, un flocon de neige et une boule de Noël à suspendre. Sept modèles gratuits avec PDF en français, grilles PNG et éditeur en français.';

export const metadata: Metadata = {
    title, description,
    alternates: { canonical: path, languages: patternLanguageAlternates('christmas') },
    openGraph: {
        title, description, locale: 'fr_FR', type: 'website',
        url: `https://fusebeadpatterns.art${path}`, siteName: 'Fuse Bead Patterns',
        images: [{ url: preview, width: 580, height: 580, alt: 'Sapin de Noël en perles à repasser' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [preview] },
};

const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title, description: collectionDescription, inLanguage: 'fr',
    url: `https://fusebeadpatterns.art${path}`,
    mainEntity: {
        '@type': 'ItemList', numberOfItems: allPatterns.length,
        itemListElement: allPatterns.map((pattern, index) => ({
            '@type': 'ListItem', position: index + 1, name: pattern.name,
            url: `https://fusebeadpatterns.art${path}#${pattern.id}`,
        })),
    },
};

export default function FrenchChristmasPatternsPage() {
    const santaHat = additionalPatterns[0];
    const santaHatPdf = getLocalizedPatternPdf(santaHat, 'fr');
    const santaHatLetterPdf = getLocalizedPatternLetterPdf(santaHat, 'fr');
    const santaHatGrid = getLocalizedPatternGrid(santaHat, 'fr');
    const santaHatTracking = { 'data-pattern-event': 'pattern_download', 'data-pattern-id': santaHat.id, 'data-pattern-palette': 'perler', 'data-pattern-entry': 'patterns', 'data-pattern-format': 'pdf' };
    const winterPatterns = additionalPatterns.slice(1);
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
            <SiteHeader locale="fr" active="patterns" pathname="/fr/modeles-perles-a-repasser-noel" />
            <main id="main-content" tabIndex={-1} className="page-shell pattern-index flex-1">
                <nav aria-label="Fil d’Ariane" className="mb-6 text-xs font-medium text-muted">
                    <ol className="flex flex-wrap items-center gap-x-2">
                        <li><Link href="/fr" className="inline-flex min-h-10 items-center hover:underline">Accueil</Link></li>
                        <li aria-hidden="true">/</li>
                        <li><Link href="/fr/patterns" className="inline-flex min-h-10 items-center hover:underline">Bibliothèque de modèles</Link></li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page">Modèles de Noël</li>
                    </ol>
                </nav>
                <h1 className="page-heading leading-snug">Modèles de Noël en perles à repasser</h1>
                <p className="mt-4 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                    Trois modèles principaux : un sapin, un bonhomme de neige et un bonhomme en pain d’épices. Quatre autres motifs complètent la sélection : un bonnet de Noël, une chaussette de Noël, un flocon de neige et une boule de Noël à suspendre. Les sept modèles ont un PDF en français, une grille PNG et un accès à l’éditeur en français, sans inscription.
                </p>
                <p className="mt-3 max-w-3xl leading-8 text-muted">Pour d’autres thèmes, parcourez la <Link href="/fr/patterns" hrefLang="fr" className="text-link">bibliothèque complète de modèles</Link>. Les liens « Détails » présentent les couleurs et les téléchargements ; « Modifier » ouvre le modèle dans l’éditeur en français.</p>
                <PatternSectionNav locale="fr" current="christmas" />
                <section id="modeles" aria-labelledby="models-heading" className="mt-9">
                    <h2 id="models-heading" className="mb-6 text-xl font-semibold leading-relaxed sm:text-2xl">Les trois modèles principaux à imprimer</h2>
                    <div className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
                        {selected.map((pattern) => (
                            <article key={pattern.id} id={pattern.id} className="pattern-card scroll-mt-6" data-pattern-card={pattern.id} aria-labelledby={`${pattern.id}-title`}>
                                <a href={getLocalizedPatternGrid(pattern, 'fr').href} hrefLang="fr" target="_blank" rel="noopener" className="block rounded-[10px]" aria-label={`${pattern.name} : agrandir la grille (nouvel onglet)`}>
                                    <div className="pattern-art">
                                        <Image src={pattern.assets.preview} alt={`${pattern.name} en perles à repasser`} width={580} height={580} unoptimized />
                                    </div>
                                </a>
                                <div className="pattern-card-title"><h3 id={`${pattern.id}-title`}>{pattern.name}</h3></div>
                                <p className="mb-4 text-sm leading-6 text-muted">{pattern.description}</p>
                                <div className="flex flex-wrap gap-x-4">
                                    <a href={`/patterns-fr/${pattern.id}/pattern.pdf`} download={`${pattern.id}-fr.pdf`} className="text-link underline decoration-line underline-offset-4 hover:decoration-accent"
                                        aria-label={`${pattern.name} : télécharger le PDF en français`}
                                        data-pattern-event="pattern_download" data-pattern-id={pattern.id} data-pattern-palette="perler" data-pattern-entry="patterns" data-pattern-format="pdf">
                                        PDF A4 (français)<span aria-hidden="true">↓</span>
                                    </a>
                                    <a href={getLocalizedPatternGrid(pattern, 'fr').href} hrefLang="fr" download={`${pattern.id}-grid.png`} className="text-link underline decoration-line underline-offset-4 hover:decoration-accent"
                                        aria-label={`${pattern.name} : télécharger la grille PNG`}
                                        data-pattern-event="pattern_download" data-pattern-id={pattern.id} data-pattern-palette="perler" data-pattern-entry="patterns" data-pattern-format="grid_png">
                                        Grille PNG<span aria-hidden="true">↓</span>
                                    </a>
                                </div>
                                <Link href={`/fr/editor?pattern=${encodeURIComponent(pattern.id)}`} prefetch={false} className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
                                    aria-label={`${pattern.name} : modifier le modèle`} data-pattern-event="pattern_editor_open" data-pattern-id={pattern.id} data-pattern-palette="perler" data-pattern-entry="patterns">
                                    Modifier
                                </Link>
                                <br />
                                <Link href={`/fr/patterns/${pattern.slug}`} hrefLang="fr" prefetch={false} className="inline-flex min-h-11 items-center text-xs text-muted underline underline-offset-4 hover:text-accent">
                                    Détails et source
                                </Link>
                            </article>
                        ))}
                    </div>
                </section>
                <section id="autre-modele" aria-labelledby="additional-model-heading" className="mt-12 border-t border-line pt-8">
                    <h2 id="additional-model-heading" className="section-heading mb-6">Un autre modèle de Noël</h2>
                    <article id={santaHat.id} className="max-w-3xl scroll-mt-6" data-pattern-card={santaHat.id} aria-labelledby="santa-hat-title">
                        <div className="grid items-start gap-6 sm:grid-cols-2">
                            <Link href={`/fr/patterns/${santaHat.slug}`} className="pattern-art block" aria-label="Bonnet de Noël : voir la grille et les détails">
                                <Image src={santaHat.assets.preview} alt="Bonnet de Noël en perles à repasser" width={580} height={580} unoptimized />
                            </Link>
                            <div>
                                <h3 id="santa-hat-title" className="text-xl font-semibold">Bonnet de Noël</h3>
                                <p className="mt-3 text-sm leading-7 text-muted">Un bonnet rouge bordé de blanc, avec un pompon. Ce nouveau motif original utilise {santaHat.beads} perles et {santaHat.colorCount} couleurs Perler Midi sur une plaque de {santaHat.gridWidth} × {santaHat.gridHeight} cases.</p>
                                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                                    <a href={santaHatPdf.href} hrefLang="fr" download {...santaHatTracking} className="text-link">PDF A4 (français) ↓</a>
                                    {santaHatLetterPdf && <a href={santaHatLetterPdf.href} hrefLang="fr" download {...santaHatTracking} className="text-link">PDF US Letter (français) ↓</a>}
                                    <a href={santaHatGrid.href} hrefLang={santaHatGrid.language} download {...santaHatTracking} data-pattern-format="grid_png" className="text-link">Grille PNG ↓</a>
                                </div>
                                <p className="mt-3 text-sm leading-7 text-muted">Choisissez le PDF adapté à votre papier. Imprimez à 100 % / taille réelle et vérifiez le repère de 50 mm. Ce motif plat n’a pas été assemblé ni testé au fer ou en suspension.</p>
                                <div className="mt-3 flex flex-wrap gap-x-5">
                                    <Link href={`/fr/patterns/${santaHat.slug}`} hrefLang="fr" className="text-link">Détails et couleurs</Link>
                                    <Link href={`/fr/editor?pattern=${santaHat.id}`} prefetch={false} data-pattern-event="pattern_editor_open" data-pattern-id={santaHat.id} data-pattern-palette="perler" data-pattern-entry="patterns" className="text-link">Modifier</Link>
                                </div>
                            </div>
                        </div>
                    </article>
                </section>
                <section id="autres-motifs" aria-labelledby="winter-patterns-heading" className="mt-12 max-w-3xl border-t border-line pt-8">
                    <h2 id="winter-patterns-heading" className="section-heading mb-6">Trois autres motifs pour Noël</h2>
                    <div className="space-y-8">
                        {winterPatterns.map(pattern => {
                            const name = getLocalizedPatternName(pattern, 'fr');
                            const pdf = getLocalizedPatternPdf(pattern, 'fr');
                            const letterPdf = getLocalizedPatternLetterPdf(pattern, 'fr');
                            const tracking = { 'data-pattern-event': 'pattern_download', 'data-pattern-id': pattern.id, 'data-pattern-palette': 'perler', 'data-pattern-entry': 'patterns', 'data-pattern-format': 'pdf' };
                            return <article key={pattern.id} id={pattern.id} data-pattern-card={pattern.id} aria-labelledby={`${pattern.id}-title`}>
                                <h3 id={`${pattern.id}-title`} className="text-xl font-semibold"><Link href={`/fr/patterns/${pattern.slug}`} hrefLang="fr" className="text-link">{name}</Link></h3>
                                <p className="mt-3 text-sm leading-7 text-muted">{pattern.beads} perles en {pattern.colorCount} couleurs Perler Midi, sur une plaque de {pattern.gridWidth} × {pattern.gridHeight} cases.</p>
                                {pattern.id === 'original-snowflake' && <p className="mt-2 text-sm leading-7 text-muted">{localizePatternNote(pattern.notes[0], 'fr')}</p>}
                                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                                    <a href={pdf.href} hrefLang="fr" download {...tracking} className="text-link">PDF A4 (français) ↓</a>
                                    {letterPdf && <a href={letterPdf.href} hrefLang="fr" download {...tracking} className="text-link">PDF US Letter (français) ↓</a>}
                                    <Link href={`/fr/patterns/${pattern.slug}`} hrefLang="fr" className="text-link">Détails et couleurs</Link>
                                    <Link href={`/fr/editor?pattern=${pattern.id}`} prefetch={false} data-pattern-event="pattern_editor_open" data-pattern-id={pattern.id} data-pattern-palette="perler" data-pattern-entry="patterns" className="text-link">Modifier</Link>
                                </div>
                            </article>;
                        })}
                    </div>
                    <p className="mt-5 text-sm leading-7 text-muted">Choisissez A4 ou US Letter selon votre papier. Imprimez à 100 % / taille réelle et vérifiez les repères de 50 mm sur votre plaque. Ces motifs n’ont pas été assemblés ni testés au fer ou en suspension.</p>
                </section>
                <section aria-labelledby="making-heading" className="mt-12 max-w-3xl border-t border-line pt-8">
                    <h2 id="making-heading" className="section-heading">{topicMessages.fr.christmas.heading}</h2>
                    {topicMessages.fr.christmas.notes.map(note => <p key={note} className="mt-4 leading-8 text-muted">{note}</p>)}
                </section>
                <section id="imprimer" aria-labelledby="print-heading" className="mt-14 border-t border-line pt-8">
                    <h2 id="print-heading" className="text-2xl font-semibold leading-relaxed">Imprimer à la bonne taille</h2>
                    <ol className="mt-5 max-w-3xl list-decimal space-y-3 pl-6 leading-8 text-muted">
                        <li>Téléchargez le PDF du motif choisi. Le PNG sert à lire la grille à l’écran ; sa taille d’impression dépend du logiciel utilisé.</li>
                        <li>Choisissez le format de papier indiqué sur le PDF : A4, ou US Letter lorsque cette version est proposée. Réglez l’échelle sur 100 % ou « Taille réelle » et désactivez « Ajuster à la page ».</li>
                        <li>Mesurez la ligne de contrôle de 50 mm sur le papier. La grille compte 29 × 29 cases espacées de 5 mm. Vérifiez aussi l’espacement sur votre propre plaque carrée.</li>
                        <li>Suivez les symboles et les quantités de la liste Perler. Les cases vides restent sans perle.</li>
                    </ol>
                    <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">
                        Ce sont des motifs plats, prévus sur une seule plaque carrée. Les couleurs à l’écran et sur papier peuvent différer des perles réelles. Ces créations originales n’ont pas été assemblées ni testées au fer. Les PDFs ne sont pas à l’échelle des perles Mini.
                    </p>
                </section>
                <section aria-labelledby="questions-heading" className="mt-12 max-w-3xl">
                    <h2 id="questions-heading" className="text-2xl font-semibold leading-relaxed">Questions fréquentes</h2>
                    <div className="mt-5 divide-y divide-line border-y border-line">
                        <details className="py-4">
                            <summary className="min-h-11 cursor-pointer py-2 font-semibold">Les modèles sont-ils gratuits ?</summary>
                            <p className="mt-2 pb-2 leading-8 text-muted">Oui. Les sept modèles ont un PDF en français et une grille PNG disponibles gratuitement, sans créer de compte. Les trois modèles principaux sont proposés en A4 ; le bonnet, la chaussette, le flocon et la boule proposent aussi un PDF US Letter.</p>
                        </details>
                        <details className="py-4">
                            <summary className="min-h-11 cursor-pointer py-2 font-semibold">Puis-je utiliser des perles Hama ?</summary>
                            <p className="mt-2 pb-2 leading-8 text-muted">
                                Les références de ces PDFs sont celles de Perler, pas de Hama. Pour une fiche déjà préparée en français, ouvrez les <Link href="/fr/modeles-perles-a-repasser#marque" className="text-link">six modèles de perles à repasser</Link> et choisissez Hama Midi. Vous pouvez aussi comparer vos couleurs disponibles ou changer la palette dans l’éditeur avant d’exporter une autre fiche. Le <Link href="/fr/guides/perler-to-hama-artkal" className="text-link">guide de changement de marque</Link> explique cette étape ; vous pouvez modifier le projet et exporter sa nouvelle version dans l’éditeur en français.
                            </p>
                        </details>
                        <details className="py-4">
                            <summary className="min-h-11 cursor-pointer py-2 font-semibold">Quel modèle choisir pour commencer ?</summary>
                            <p className="mt-2 pb-2 leading-8 text-muted">Le sapin utilise quatre couleurs et de grandes zones pleines. Le bonhomme en pain d’épices utilise trois couleurs. Regardez les petites zones de la grille et préparez les couleurs avant de commencer.</p>
                        </details>
                    </div>
                </section>
            </main>
            <SiteFooter locale="fr" active="patterns" pathname="/fr/modeles-perles-a-repasser-noel" />
        </>
    );
}
