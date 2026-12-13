'use client';

import { useId, useRef, useState, useSyncExternalStore } from 'react';
import type { PrivacyPreferencesCopy } from '@/lib/analytics-consent-copy-en';
import { getAnalyticsConsent, getServerAnalyticsConsent, setAnalyticsConsent, startAnalytics, subscribeAnalyticsConsent } from '../../lib/analytics-consent';
import styles from './PrivacyPreferencesButton.module.css';

const subscribeToClient = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function PrivacyPreferencesButton({ copy, compact = false }: { copy: PrivacyPreferencesCopy; compact?: boolean }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const headingId = useId();
    const consent = useSyncExternalStore(subscribeAnalyticsConsent, getAnalyticsConsent, getServerAnalyticsConsent);
    // Keep the prompt out of SSR and read saved choices before showing it.
    const isClient = useSyncExternalStore(subscribeToClient, clientSnapshot, serverSnapshot);
    const [failed, setFailed] = useState(false);
    const openDetails = () => { setFailed(false); dialog.current?.showModal(); };
    const choose = (value: 'granted' | 'denied') => {
        const saved = setAnalyticsConsent(value);
        setFailed(!saved);
        if (saved) {
            // An unchanged Allow choice does not rerun the React consent effect.
            // It can explicitly retry an earlier SDK network failure instead.
            if (value === 'granted' && consent === 'granted') startAnalytics();
            dialog.current?.close();
        }
    };
    return (
        <>
            <button type="button" className={compact ? `${styles.trigger} ${styles.compactTrigger}` : styles.trigger} aria-label={compact ? copy.button : undefined} title={compact ? copy.button : undefined} onClick={openDetails}>
                {compact ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z" /><path d="M9 12h6m-3-3v6" /></svg> : copy.button}
            </button>
            {isClient && (consent === 'unknown' || failed) && (
                <section className={compact ? `${styles.prompt} ${styles.compactPrompt}` : styles.prompt} aria-labelledby={`${headingId}-prompt`} onKeyDownCapture={event => event.stopPropagation()}>
                    <div className={styles.promptText}>
                        <h2 id={`${headingId}-prompt`}>{copy.prompt}</h2>
                        <p>{copy.promptDescription} <button type="button" className={styles.details} onClick={openDetails}>{copy.details}</button></p>
                        {failed && <p role="alert">{copy.error}</p>}
                    </div>
                    <div className={styles.promptActions}>
                        <button type="button" onClick={() => choose('denied')}>{copy.reject}</button>
                        <button type="button" onClick={() => choose('granted')}>{copy.allow}</button>
                    </div>
                </section>
            )}
            <dialog ref={dialog} className={styles.dialog} aria-labelledby={headingId} onKeyDownCapture={event => event.stopPropagation()}>
                <h2 id={headingId}>{copy.heading}</h2>
                <p>{copy.description}</p>
                <p>{copy.choice}</p>
                <p role="status">{failed ? copy.error : copy[consent]}</p>
                <div className={styles.actions}>
                    <button type="button" onClick={() => choose('denied')}>{consent === 'granted' ? copy.withdraw : copy.reject}</button>
                    <button type="button" onClick={() => choose('granted')}>{copy.allow}</button>
                    <button type="button" onClick={() => dialog.current?.close()}>{copy.close}</button>
                </div>
            </dialog>
        </>
    );
}
