import { describe, expect, it } from 'vitest';

import { Color } from '../color/color.model';
import { MATCHINGS } from './matching.model';

describe('color matching formulas', () => {
    const identicalPairs: Array<[Color, Color]> = [
        [new Color(0, 0, 0, 255), new Color(0, 0, 0, 255)],
        [new Color(255, 255, 255, 255), new Color(255, 255, 255, 255)],
        [new Color(48, 98, 152, 128), new Color(48, 98, 152, 128)],
    ];

    it.each(Object.values(MATCHINGS))(
        '$name returns 0 for identical colors and stays finite/non-negative',
        (matching) => {
            for (const [c1, c2] of identicalPairs) {
                expect(matching.delta(c1, c2)).toBe(0);
            }
            const a = new Color(208, 45, 64, 255);
            const b = new Color(28, 194, 99, 255);
            const ab = matching.delta(a, b);
            const ba = matching.delta(b, a);
            expect(Number.isFinite(ab)).toBe(true);
            expect(ab).toBeGreaterThan(0);
            expect(Number.isFinite(ba)).toBe(true);
            expect(ba).toBeGreaterThan(0);
        }
    );

    it('computes exact Euclidean RGBA distance', () => {
        expect(
            MATCHINGS.EUCLIDEAN.delta(
                new Color(10, 20, 30, 40),
                new Color(13, 24, 30, 40)
            )
        ).toBe(5);
        expect(
            MATCHINGS.EUCLIDEAN.delta(
                new Color(0, 0, 0, 255),
                new Color(0, 0, 0, 155)
            )
        ).toBe(100);
    });

    it('matches CIE2000 symmetry, zero-chroma edge cases, and perceptual ordering', () => {
        const black = new Color(0, 0, 0, 255);
        const gray = new Color(128, 128, 128, 255);
        const darkGray = new Color(110, 110, 110, 255);
        const white = new Color(255, 255, 255, 255);
        const red = new Color(220, 40, 40, 255);
        const blue = new Color(30, 60, 220, 255);

        expect(MATCHINGS.DELTA_E_CIE2000.delta(black, black)).toBe(0);
        expect(MATCHINGS.DELTA_E_CIE2000.delta(gray, darkGray)).toBeCloseTo(
            MATCHINGS.DELTA_E_CIE2000.delta(darkGray, gray),
            12
        );
        expect(MATCHINGS.DELTA_E_CIE2000.delta(red, blue)).toBeCloseTo(
            MATCHINGS.DELTA_E_CIE2000.delta(blue, red),
            12
        );
        expect(MATCHINGS.DELTA_E_CIE2000.delta(gray, darkGray)).toBeLessThan(
            MATCHINGS.DELTA_E_CIE2000.delta(black, white)
        );
        expect(MATCHINGS.DELTA_E_CIE2000.delta(red, blue)).toBeGreaterThan(30);
    });
});
