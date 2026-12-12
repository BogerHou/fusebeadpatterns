import { describe, expect, it } from 'vitest';

import { tutorialProjects } from '../guides/tutorial-projects';
import { patterns } from './catalog';
import { hamaPatterns } from './hama';
import { hamaCreeperProjectId } from './hama-character-variants';
import { hamaBlackCatProjectId } from './hama-original-variants';
import { isKnownLibraryProjectId, KNOWN_LIBRARY_PROJECT_IDS } from './known-project-ids';
import { miniGhostProjectId } from './mini';
import { getLibraryProject } from './project-links';

describe('KNOWN_LIBRARY_PROJECT_IDS', () => {
    it('matches the exact union of all published library project IDs', () => {
        const expected = new Set<string>([
            ...patterns.map((pattern) => pattern.id),
            ...tutorialProjects.map((project) => project.id),
            miniGhostProjectId,
            hamaCreeperProjectId,
            hamaBlackCatProjectId,
            ...hamaPatterns.map((pattern) => pattern.projectId),
        ]);

        expect(KNOWN_LIBRARY_PROJECT_IDS).toEqual(expected);
        for (const id of KNOWN_LIBRARY_PROJECT_IDS) {
            expect(isKnownLibraryProjectId(id)).toBe(true);
            expect(getLibraryProject(id)).toBeDefined();
        }
    });

    it('rejects unknown or prototype-property project IDs', () => {
        for (const invalid of ['', '__proto__', 'constructor', 'toString', '../secret', 'unknown-id']) {
            expect(isKnownLibraryProjectId(invalid)).toBe(false);
        }
    });
});
