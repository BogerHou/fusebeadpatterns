import { describe, expect, it } from 'vitest';
import { getGuideBySlug } from '../../app/(english)/guides/guide-data';
import { SITE_LOCALES } from '../i18n/locales';
import { blockShapeCopy } from '../block-shapes/copy';
import { blockShapeFaqs } from '../block-shapes/faqs';
import { getLocalizedPatternSection, localizedSectionMetadata } from '../patterns/localized-sections';
import { getGuideFaqs } from './faqs';

const upgradedGuideSlugs = [
    'beadifier-alternative',
    'mini-perler-beads',
    'perler-vs-hama-vs-artkal',
    'how-to-iron-perler-beads',
    'perler-beads-for-beginners',
] as const;

describe('Batch 2 low-CTR guide & tool FAQ/metadata upgrades', () => {
    it('keeps upgraded English guide descriptions within 160 characters and sets fresh updatedAt', () => {
        for (const slug of upgradedGuideSlugs) {
            const guide = getGuideBySlug(slug);
            expect(guide).toBeDefined();
            expect(guide!.updatedAt).toBe('2026-12-13');
            expect(guide!.metadataTitle?.trim().length).toBeGreaterThan(20);
            expect(Array.from(guide!.description).length).toBeLessThanOrEqual(160);
        }
    });

    it('provides 3 distinct localized FAQs per upgraded guide across all 4 locales', () => {
        for (const slug of upgradedGuideSlugs) {
            const seenQuestions = new Set<string>();
            for (const locale of SITE_LOCALES) {
                const faqs = getGuideFaqs(slug, locale);
                expect(faqs).toHaveLength(3);
                for (const faq of faqs) {
                    expect(faq.question.trim().length).toBeGreaterThan(8);
                    expect(faq.answer.trim().length).toBeGreaterThan(25);
                    expect(seenQuestions.has(faq.question)).toBe(false);
                    seenQuestions.add(faq.question);
                }
            }
        }
    });

    it('provides valid localized FAQs and tightened Japanese circle generator metadata', () => {
        expect(Array.from(blockShapeCopy.ja.description).length).toBeLessThanOrEqual(160);
        for (const locale of SITE_LOCALES) {
            expect(blockShapeFaqs[locale]).toHaveLength(3);
            for (const faq of blockShapeFaqs[locale]) {
                expect(faq.question.trim().length).toBeGreaterThan(8);
                expect(faq.answer.trim().length).toBeGreaterThan(25);
            }
        }
        const dePokemon = getLocalizedPatternSection('pokemon', 'de')!;
        const deMeta = localizedSectionMetadata(dePokemon, 'de');
        expect(dePokemon.metadataTitle).toContain('Bügelperlen-Vorlagen');
        expect(deMeta.description).toBe(dePokemon.description);
        expect(Array.from(deMeta.description as string).length).toBeLessThanOrEqual(160);
    });
});
