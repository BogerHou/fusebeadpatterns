import type { ColorLimit } from './conversion';

const sources = {
    rocket: { path: '/guides/photo-to-pattern/rocket-source.png', name: 'rocket-source.png', mime: 'image/png', width: 1254, height: 1254 },
    cat: { path: '/guides/photo-to-pattern/cat-source.jpg', name: 'cat-source.jpg', mime: 'image/jpeg', width: 792, height: 960 },
} as const;
const variants = {
    '32-original': { side: 32, colorLimit: 'original' },
    '64-original': { side: 64, colorLimit: 'original' },
    '64-16-colors': { side: 64, colorLimit: 16 },
} as const;

export type PixelPracticeId = `${keyof typeof sources}-${keyof typeof variants}`;
export type PixelPracticePreset = { id: PixelPracticeId; path: string; name: string; mime: string; width: number; height: number; side: 32 | 64; colorLimit: ColorLimit };

/** Resolve an ID, never a caller-supplied image URL or conversion settings. */
export function pixelPracticePreset(id: unknown): PixelPracticePreset {
    for (const source of ['rocket', 'cat'] as const) {
        for (const variant of ['32-original', '64-original', '64-16-colors'] as const) {
            if (id === `${source}-${variant}`) return { id: id as PixelPracticeId, ...sources[source], ...variants[variant] };
        }
    }
    throw new Error('Unknown pixel example');
}

/** A provider owns one registration; an old StrictMode cleanup cannot remove its successor. */
export function createPixelPracticeBridge() {
    type Registration = { start: (id: PixelPracticeId) => void; enabled: boolean };
    let owner: Registration | null = null;
    const listeners = new Set<() => void>();
    const notify = () => { for (const listener of listeners) listener(); };
    return {
        subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
        available: () => owner?.enabled ?? false,
        start(id: PixelPracticeId) { pixelPracticePreset(id); if (owner?.enabled) owner.start(id); },
        register(start: Registration['start'], enabled: boolean) {
            const registration = { start, enabled }; owner = registration; notify();
            return {
                setEnabled(value: boolean) { if (owner === registration && value !== registration.enabled) { registration.enabled = value; notify(); } },
                unregister() { if (owner === registration) { owner = null; notify(); } },
            };
        },
    };
}
