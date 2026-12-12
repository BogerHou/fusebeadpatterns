import { describe, expect, it } from 'vitest';

import { guidePages } from '../../app/(english)/guides/guide-data';
import { getFooterGuideLinks } from './footer-links';
import { getGuideSummaries } from './localized';

describe('getFooterGuideLinks', () => {
    it('matches English guidePages order, titles, and paths', () => {
        expect(getFooterGuideLinks('en')).toEqual(
            guidePages.map((guide) => ({
                slug: guide.slug,
                title: guide.title,
                href: `/guides/${guide.slug}`,
                language: 'en',
            }))
        );
    });

    it.each(['de', 'fr', 'ja'] as const)(
        'matches localized guide summaries for %s',
        (locale) => {
            expect(getFooterGuideLinks(locale)).toEqual(
                getGuideSummaries(locale).map(({ slug, title, href, language }) => ({
                    slug,
                    title,
                    href,
                    language,
                }))
            );
        }
    );
});
