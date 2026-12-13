import type { Metadata } from 'next';
import Editor from '@/components/editor/Editor';
import { getEditorMessagesDict } from '@/lib/editor/messages';
import { getPrivacyPreferencesCopy } from '@/lib/analytics-consent-copy';
import { getEditorEntryCopyBundle } from '@/lib/editor/entry-copy-bundle';

export const metadata: Metadata = {
    title: 'Éditeur de modèles de perles | Fuse Bead Patterns',
    description: 'Retouchez votre modèle de perles à repasser : dessinez, remplissez, effacez et changez les couleurs avant de l’enregistrer.',
    alternates: { canonical: '/fr/editor' },
    robots: { index: false, follow: true },
};
export default function FrenchEditor() { return <Editor mode="editor" locale="fr" messages={getEditorMessagesDict('fr')} privacyCopy={getPrivacyPreferencesCopy('fr')} entryCopy={getEditorEntryCopyBundle('fr')} />; }
