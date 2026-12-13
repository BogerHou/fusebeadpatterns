'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { getBoardMaterialsEntryCopy } from '../../lib/editor/board-materials-entry-copy';
import type { BoardMaterialsContentProps, BoardMaterialsView } from './BoardMaterialsContent';

export type { BoardMaterialsView };

const BoardMaterialsContent = dynamic(() => import('./BoardMaterialsContent'), { ssr: false });

export function BoardMaterialsPanel(props: BoardMaterialsContentProps) {
    const copy = getBoardMaterialsEntryCopy(props.locale);
    const [open, setOpen] = useState(false);
    return <details onToggle={event => setOpen(event.currentTarget.open)} className="rounded-lg border border-[#d9ded5] bg-[#f9faf7] p-3">
        <summary className="min-h-8 cursor-pointer text-sm font-semibold">{copy.title}</summary>
        {open && <div className="mt-3"><BoardMaterialsContent {...props} /></div>}
    </details>;
}
