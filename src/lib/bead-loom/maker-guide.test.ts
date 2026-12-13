import { describe, expect, it } from 'vitest';
import { SITE_LOCALES } from '../i18n/locales';
import { beadLetterFaqs } from '../bead-letters/faqs';
import { bannerFaqs } from '../minecraft-banners/faqs';
import { qrBeadFaqs } from '../qr-beads/faqs';
import { loomMakerGuide } from './maker-guide';

describe('Batch 4 tool guide & FAQ enrichment across 4 locales', () => {
    it('provides localized bead loom Delica vs. round table and 4 distinct FAQs', () => {
        const seenQuestions = new Set<string>();
        for (const locale of SITE_LOCALES) {
            const copy = loomMakerGuide[locale];
            expect(copy.rows).toHaveLength(2);
            expect(copy.headers).toHaveLength(4);
            expect(copy.faqs).toHaveLength(4);
            for (const faq of copy.faqs) {
                expect(faq.question.trim().length).toBeGreaterThan(8);
                expect(faq.answer.trim().length).toBeGreaterThan(25);
                expect(seenQuestions.has(faq.question)).toBe(false);
                seenQuestions.add(faq.question);
            }
        }
    });

    it('provides 4 distinct localized FAQs for bead letters and QR bead patterns', () => {
        for (const dataset of [beadLetterFaqs, qrBeadFaqs] as const) {
            const seenQuestions = new Set<string>();
            for (const locale of SITE_LOCALES) {
                expect(dataset[locale]).toHaveLength(4);
                for (const faq of dataset[locale]) {
                    expect(faq.question.trim().length).toBeGreaterThan(8);
                    expect(faq.answer.trim().length).toBeGreaterThan(25);
                    expect(seenQuestions.has(faq.question)).toBe(false);
                    seenQuestions.add(faq.question);
                }
            }
        }
    });

    it('provides 3 distinct localized FAQs per mode for Minecraft banners and banner letters', () => {
        const seenQuestions = new Set<string>();
        for (const mode of ['designer', 'letters'] as const) {
            for (const locale of SITE_LOCALES) {
                const faqs = bannerFaqs[locale][mode];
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
});
