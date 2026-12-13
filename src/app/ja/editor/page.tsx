import type { Metadata } from 'next';
import Editor from '@/components/editor/Editor';
import { getEditorMessagesDict } from '@/lib/editor/messages';
import { getPrivacyPreferencesCopy } from '@/lib/analytics-consent-copy';
import { getEditorEntryCopyBundle } from '@/lib/editor/entry-copy-bundle';

export const metadata: Metadata = {
    title: 'アイロンビーズ図案エディター | Fuse Bead Patterns',
    description: 'アイロンビーズの図案をマスごとに編集。描画、塗りつぶし、消しゴム、ブランドの配色変更を使って図案を保存できます。',
    alternates: { canonical: '/ja/editor' },
    robots: { index: false, follow: true },
};
export default function JapaneseEditor() { return <Editor mode="editor" locale="ja" messages={getEditorMessagesDict('ja')} privacyCopy={getPrivacyPreferencesCopy('ja')} entryCopy={getEditorEntryCopyBundle('ja')} />; }
