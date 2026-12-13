'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type { ToolMenuProps } from '../../lib/layout/tool-menu';
import styles from './LanguageSwitcher.module.css';

export default function ToolMenu({ locale, label, homeHref, tools }: ToolMenuProps) {
    const pathname = usePathname();
    const detailsRef = useRef<HTMLDetailsElement>(null);
    const summaryRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const dismissOutside = (event: PointerEvent) => {
            if (detailsRef.current && !detailsRef.current.contains(event.target as Node)) detailsRef.current.open = false;
        };
        const dismissWithEscape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape' || !detailsRef.current?.open) return;
            event.preventDefault();
            detailsRef.current.open = false;
            summaryRef.current?.focus();
        };
        document.addEventListener('pointerdown', dismissOutside);
        document.addEventListener('keydown', dismissWithEscape);
        return () => {
            document.removeEventListener('pointerdown', dismissOutside);
            document.removeEventListener('keydown', dismissWithEscape);
        };
    }, []);

    const isToolActive = tools.some(tool => tool.href !== homeHref && pathname === tool.href);

    return (
        <details ref={detailsRef} className={`${styles.switcher} ${styles.tools}`} onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false;
        }}>
            <summary ref={summaryRef} className={`${styles.summary} ${styles.toolSummary}`} data-active={isToolActive ? 'true' : undefined} aria-label={label}>
                {label}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="1.5" /></svg>
            </summary>
            <ul className={`${styles.menu} ${styles.toolList}`} aria-label={label}>
                {tools.map(tool => (
                    <li key={tool.href}>
                        {/* Native links also engage the drawing workspaces' leave protection. */}
                        <a href={tool.href} hrefLang={locale} className={styles.option} aria-current={pathname === tool.href ? 'page' : undefined}>{tool.label}</a>
                    </li>
                ))}
            </ul>
        </details>
    );
}
