import type { BeadColorLimitCopy } from './bead-color-limit-copy';
import type { BoardMaterialsEntryCopy } from './board-materials-entry-copy';
import type { CraftProgressEntryCopy } from './craft-progress-entry-copy';
import type { ProjectOpenCopy } from './project-open-copy';
import type { SourceBackgroundEntryCopy } from './source-background-entry-copy';
import type { SourceCropEntryCopy } from './source-crop-entry-copy';
import {
    DEFAULT_LANGUAGE_SWITCH_TARGETS,
    LANGUAGE_SWITCHER_COPY_EN,
    type LanguageSwitcherCopy,
    type LanguageSwitchTarget,
} from '../layout/language-switcher-copy-en';

export type LargePatternTemplates = {
    warning: string;
    confirm: string;
};

export type EditorEntryCopyBundle = {
    beadColorLimit: BeadColorLimitCopy;
    projectOpen: ProjectOpenCopy;
    sourceCropEntry: SourceCropEntryCopy;
    sourceBackgroundEntry: SourceBackgroundEntryCopy;
    craftProgressEntry: CraftProgressEntryCopy;
    boardMaterialsEntry: BoardMaterialsEntryCopy;
    pixelBeadReturnLabel: string;
    largePatternTemplates: LargePatternTemplates;
    languageSwitcher: LanguageSwitcherCopy;
    languageSwitchTargets: readonly LanguageSwitchTarget[];
};

export const EDITOR_ENTRY_COPY_EN: EditorEntryCopyBundle = {
    beadColorLimit: {
        applySettingsHint: 'Apply your pattern setup changes first.',
        open: 'Reduce bead colors',
        title: 'Choose a bead color limit',
        summary: 'Automatic conversion uses at most the limit you set, with colors from your selected bead brands.',
        label: 'Maximum colors for automatic conversion',
        unlimited: 'No limit',
        hint: 'Leave blank for no limit, or enter a whole number from 1 to 512. Apply to the current pattern to change its colors while keeping edited bead positions. You can undo this change.',
        currentCount: 'Materials list: {count} colors',
        unmatchedCount: '{count} occupied cells are not in the materials list.',
        appliedLimit: 'Automatic conversion: up to {count} colors',
        noLimit: 'Automatic conversion: no color limit',
        nullCurrentNote: 'Turning off the limit keeps your edited beads; it does not restore earlier detail.',
        applyCurrent: 'Apply to current pattern',
        regenerate: 'Convert source image again',
        sourceWarning: 'Converting the source image again replaces hand-edited beads and starts a new undo history.',
        manualNote: 'Manual edits and brand changes can use more colors than this limit. The materials list shows the colors actually used.',
        cancel: 'Cancel',
        busy: 'Applying color limit…',
        error: 'The color limit could not be applied. Your current pattern is unchanged. Try again.',
        invalid: 'Leave blank for no limit, or enter a whole number from 1 to 512.',
        disabledSource: 'A source image is needed for this option.',
    },
    projectOpen: {
        replaceConfirm: 'Opening this project replaces your current pattern, original image and settings, and clears Undo/Redo history. Save a project copy first if needed; project files do not save that history. Cancel keeps your current work. Open this project?',
        busy: 'Wait for the current operation to finish, then try opening the project again.',
        invalid: 'Could not open project file. Choose a bead-pattern project JSON file.',
        readError: 'Could not read project file.',
    },
    sourceCropEntry: {
        open: 'Crop image',
        applied: 'Image cropped',
        pixelUnit: 'pixels',
        cancel: 'Cancel',
        wait: 'Wait for the current conversion to finish, then try again.',
        invalid: 'Enter whole pixels within the image. Width and height must be at least 1.',
        error: 'The new pattern could not be generated. Your current pattern is unchanged. Try again or cancel.',
        uploadError: 'This image could not be converted. Your current pattern is unchanged. Try another image.',
    },
    sourceBackgroundEntry: {
        open: 'Remove background',
        applied: 'Background settings applied',
        invalid: 'Enter a six-digit hex color and a whole tolerance from 0 to 255.',
        limitError: 'This image area is too large to process. Crop it to at most 8 million pixels and 16,384 pixels per side, then try again.',
        error: 'The new pattern could not be generated. Your current pattern is unchanged. Retry or cancel.',
    },
    craftProgressEntry: {
        open: 'Track bead progress',
        openError: 'Progress is not ready. Try again after the pattern finishes updating.',
        applySettingsHint: 'Apply the pending pattern settings first.',
        loading: 'Loading saved progress…',
    },
    boardMaterialsEntry: {
        title: 'Per-board materials',
        error: 'The board PDF could not be created. Your pattern has not changed.',
    },
    pixelBeadReturnLabel: 'Return to pixel editor',
    largePatternTemplates: {
        warning: '{count} bead positions. Large patterns can process slowly; reduce boards or turn off dithering if it feels stuck.',
        confirm: 'This setup creates {count} bead positions and may make the browser slow or temporarily unresponsive.\n\nContinue? For faster results, reduce boards or turn off dithering.',
    },
    languageSwitcher: LANGUAGE_SWITCHER_COPY_EN,
    languageSwitchTargets: DEFAULT_LANGUAGE_SWITCH_TARGETS,
};
