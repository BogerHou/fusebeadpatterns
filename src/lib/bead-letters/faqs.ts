import type { SiteLocale } from '../i18n/locales';

export type BeadLetterFaqItem = {
    question: string;
    answer: string;
};

export const beadLetterFaqHeading: Record<SiteLocale, string> = {
    en: 'Bead lettering questions',
    de: 'Häufige Fragen zu Bügelperlen-Buchstaben',
    fr: 'Questions sur les lettres en perles à repasser',
    ja: 'アイロンビーズの文字図案に関する質問',
};

export const beadLetterRelatedGuides: Record<SiteLocale, {
    heading: string;
    keychainLabel: string;
    ironingLabel: string;
}> = {
    en: {
        heading: 'Related guides:',
        keychainLabel: 'How to make Perler bead keychains',
        ironingLabel: 'How to iron Perler beads cleanly',
    },
    de: {
        heading: 'Passende Anleitungen:',
        keychainLabel: 'Schlüsselanhänger aus Bügelperlen machen',
        ironingLabel: 'Perler-Bügelperlen richtig bügeln',
    },
    fr: {
        heading: 'Guides utiles :',
        keychainLabel: 'Faire un porte-clés en perles à repasser',
        ironingLabel: 'Comment repasser les perles Perler',
    },
    ja: {
        heading: '関連ガイド：',
        keychainLabel: 'アイロンビーズのキーホルダーの作り方',
        ironingLabel: 'アイロンビーズのきれいなアイロン掛け方法',
    },
};

export const beadLetterFaqs: Record<SiteLocale, readonly BeadLetterFaqItem[]> = {
    en: [
        {
            question: 'What bead letter size fits on a single 29×29 pegboard?',
            answer: 'Letters that are 5 to 7 beads tall work best on a single standard 29×29 pegboard for keychains, magnets, and short names. Taller 10+ bead display lettering fits cleanly across interlocked boards for wall signs and door plaques.',
        },
        {
            question: 'How do I keep beaded names connected as one sturdy piece?',
            answer: 'Add a 1-bead backing bar behind narrow letter stems or connect neighboring letters with a contrasting outline border in the Bead Pattern Editor so thin vertical strokes do not snap after fusing.',
        },
        {
            question: 'How do I prevent Perler bead letters from curling while cooling?',
            answer: 'Because individual letter strokes are narrow, place freshly ironed letters under parchment paper beneath a flat heavy book immediately after fusing each side until completely cool.',
        },
        {
            question: 'Can I print a bead letter pattern at actual 1:1 size for 5mm pegboards?',
            answer: 'Yes. Export the editable project from this tool and open it in the Bead Pattern Editor, where you can refine spacing and export a 1:1 actual-size 5mm printable PDF chart for supported 29×29 Midi pegboards.',
        },
    ],
    de: [
        {
            question: 'Welche Buchstabengröße passt auf eine einzelne 29×29-Steckplatte?',
            answer: 'Für Schlüsselanhänger, Magnete und kurze Namen eignen sich 5 bis 7 Perlen hohe Buchstaben auf einer Standardplatte (29×29). Größere Schriftzüge ab 10 Perlen Höhe lassen sich auf verbundenen Platten für Tür- und Wandschilder stecken.',
        },
        {
            question: 'Wie verbinde ich einzelne Perlen-Buchstaben zu einem stabilen Schriftzug?',
            answer: 'Fügen Sie im Bügelperlen-Editor eine 1 Perle breite Verbindungsleiste unter dem Wort hinzu oder legen Sie einen gemeinsamen Rahmen um die Buchstaben, damit schmale Stege nach dem Bügeln nicht brechen.',
        },
        {
            question: 'Wie verhindere ich, dass sich gebügelte Buchstaben beim Abkühlen wellen?',
            answer: 'Da schmale Buchstabenlinien sich schneller verziehen, sollten Sie das Motiv nach dem Bügeln noch unter dem Backpapier sofort mit einem schweren, flachen Buch beschweren, bis die Perlen vollständig abgekühlt sind.',
        },
        {
            question: 'Kann ich ein Buchstabenmuster in Originalgröße (1:1) für 5-mm-Platten drucken?',
            answer: 'Ja. Speichern Sie hier zuerst das bearbeitbare Projekt und öffnen Sie es im Bügelperlen-Editor, um den Wortabstand anzupassen und ein maßstabsgetreues 1:1-PDF für unterstützte 29×29-Midi-Steckplatten auszugeben.',
        },
    ],
    fr: [
        {
            question: 'Quelle taille de lettres tient sur une seule plaque 29×29 ?',
            answer: 'Les lettres de 5 à 7 perles de haut conviennent très bien aux porte-clés, magnets et prénoms courts sur une seule plaque standard 29×29. Les grands alphabets de 10 perles et plus s’assemblent sur plusieurs plaques clipsées pour les plaques de porte.',
        },
        {
            question: 'Comment garder un prénom en perles solide en un seul morceau ?',
            answer: 'Ajoutez une base continue d’une rangée de perles ou un contour contrastant reliant les lettres voisines dans l’éditeur afin d’éviter que les jambes fines des lettres ne cassent après le repassage.',
        },
        {
            question: 'Comment éviter que les lettres en perles à repasser ne gondolent en refroidissant ?',
            answer: 'Les formes étroites refroidissent de façon inégale : posez immédiatement un livre plat et lourd sur le papier sulfurisé juste après le repassage de chaque face jusqu’au refroidissement complet.',
        },
        {
            question: 'Puis-je imprimer un alphabet en taille réelle 1:1 pour des plaques Midi 5 mm ?',
            answer: 'Oui. Enregistrez d’abord le projet modifiable ici, puis ouvrez-le dans l’éditeur de modèles pour ajuster l’espacement et exporter un PDF imprimable à l’échelle réelle 1:1 pour plaques Midi 29×29 prises en charge.',
        },
    ],
    ja: [
        {
            question: '29×29の標準プレート1枚に収まる文字サイズはどのくらいですか？',
            answer: 'キーホルダーやマグネット、短い名前なら高さ5〜7粒の文字が29×29プレート1枚に余裕で収まります。壁飾りやドアプレート用の大きな文字（高さ10粒以上）は、プレートを連結して作成できます。',
        },
        {
            question: 'アイロンビーズでつなげた名前が折れないようにするコツは？',
            answer: 'エディターで文字の下に1列分の土台バーを付けたり、文字同士が隣り合う輪郭を繋げたりすると、細い縦線がアイロン後に折れにくくなります。',
        },
        {
            question: 'アイロン後の文字ビーズが冷めるときに反るのを防ぐには？',
            answer: '細い文字は冷める際に反りやすいため、両面にアイロンを掛けた直後にクッキングシートの上から平らで重い本を載せ、完全に冷めるまで押さえてください。',
        },
        {
            question: '5mmミディビーズ用の実寸大（1:1）PDFとして印刷できますか？',
            answer: 'はい。このツールで編集用プロジェクトを保存し、アイロンビーズエディターで開くと、文字間隔を調整したうえで対応する29×29ミディプレート向けの実寸大1:1 PDFを書き出せます。',
        },
    ],
};
