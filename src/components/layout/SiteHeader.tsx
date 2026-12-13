import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import type { SiteLocale } from '@/lib/i18n/locales';
import { siteNavigation } from '@/lib/i18n/site-navigation';
import { localeRoutes } from '@/lib/i18n/routes';
import brandAssets from '@/lib/brand-assets.json';
import LanguageSwitcher from './LanguageSwitcher';
import ToolMenu from './ToolMenu';
import { getLanguageSwitcherCopy, getLanguageSwitcherTargets } from '@/lib/layout/language-switcher';
import { getToolMenuProps } from '@/lib/layout/tool-menu';
import styles from './LanguageSwitcher.module.css';

type SiteHeaderSection = 'generator' | 'patterns' | 'editor' | 'guides' | 'about' | 'chrome-extension';

type SiteHeaderProps = {
    active?: SiteHeaderSection;
    locale?: SiteLocale;
    pathname?: string;
};

type HeaderLink = {
    id: SiteHeaderSection;
    label: string;
    href: string;
    prefetch?: false;
    hrefLang?: SiteLocale;
};

export default function SiteHeader({ active, locale = 'en', pathname }: SiteHeaderProps) {
    const copy = siteNavigation[locale];
    const routes = localeRoutes[locale];
    const targets = getLanguageSwitcherTargets(pathname ?? routes.home);
    const extensionLabel = {
        en: 'Chrome Extension', de: 'Chrome-Erweiterung',
        fr: 'Extension Chrome', ja: 'Chrome 拡張機能',
    }[locale];
    const navItems: HeaderLink[] = [
        { id: 'generator', label: copy.generator, href: routes.home },
        { id: 'patterns', label: copy.patterns, href: routes.patterns },
        { id: 'editor', label: copy.editor, href: routes.editor, prefetch: false },
        { id: 'guides', label: copy.guides, href: routes.guides },
        { id: 'about', label: copy.about, href: routes.about },
        { id: 'chrome-extension', label: extensionLabel, href: routes.extension },
    ];
    return (
        <header className="site-header">
            <a href="#main-content" className="skip-link">{copy.skip}</a>
            <div className={`site-header-inner ${styles.headerInner}`}>
                <Link href={routes.home} prefetch={false} className={`site-brand ${styles.brand}`}>
                    <Image src={brandAssets.headerLogo} alt="" width={36} height={36} unoptimized />
                    <span className="site-brand-name">Fuse Bead Patterns</span>
                </Link>
                <input type="checkbox" id="site-nav-toggle" className={styles.navToggle} aria-label={copy.main} />
                <label htmlFor="site-nav-toggle" className={styles.navToggleLabel} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                        <path d="M3 5h14M3 10h14M3 15h14" />
                    </svg>
                </label>
                <nav className={`site-nav ${styles.navigation}`} aria-label={copy.main}>
                    {navItems.map((item) => (
                        <Fragment key={item.id}>
                            <Link href={item.href} hrefLang={item.hrefLang} prefetch={false} className={item.id === 'chrome-extension' ? styles.extensionLink : undefined} aria-label={item.label} aria-current={item.id === active ? 'page' : undefined}>
                                {item.label}
                            </Link>
                            {item.id === 'generator' ? <ToolMenu {...getToolMenuProps(locale)} /> : null}
                        </Fragment>
                    ))}
                </nav>
                <LanguageSwitcher locale={locale} className={styles.headerSwitcher} copy={getLanguageSwitcherCopy(locale)} targets={targets} />
            </div>
        </header>
    );
}
