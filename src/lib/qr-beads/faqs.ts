import type { SiteLocale } from '../i18n/locales';

export type QrBeadFaqItem = {
    question: string;
    answer: string;
};

export const qrBeadFaqHeading: Record<SiteLocale, string> = {
    en: 'QR code fuse bead questions',
    de: 'Häufige Fragen zu QR-Codes aus Bügelperlen',
    fr: 'Questions sur les QR codes en perles à repasser',
    ja: 'アイロンビーズQRコードのよくある質問',
};

export const qrBeadFaqs: Record<SiteLocale, readonly QrBeadFaqItem[]> = {
    en: [
        {
            question: 'What is the smallest scannable QR code Perler bead pattern?',
            answer: 'The minimum scannable grid is 29×29 beads: 21×21 data modules for a Version 1 QR code plus a mandatory 4-bead light quiet-zone border around all four sides, fitting cleanly on one standard 29×29 pegboard.',
        },
        {
            question: 'Why does my QR code bead pattern grow larger than 29×29 beads?',
            answer: 'Long URLs or higher error-correction levels encode more data modules (25×25, 29×29, or larger before adding the quiet zone). Use a concise link or shorter text to keep the final pattern compact.',
        },
        {
            question: 'Which fuse bead colors scan reliably with smartphone cameras?',
            answer: 'Stick to solid, opaque high-contrast pairs such as black beads on a bright white background. Avoid translucent, metallic, glow-in-the-dark, or pastel beads that lower contrast under indoor lighting.',
        },
        {
            question: 'How do I test and iron a beaded QR code so it still scans?',
            answer: 'Place white paper beneath your clear pegboard and test-scan the unmelted beads with your phone first. When fusing, use medium dry heat and keep square bead edges distinct without melting dark modules into adjacent white squares.',
        },
    ],
    de: [
        {
            question: 'Was ist die kleinste scannbare Größe für einen Bügelperlen-QR-Code?',
            answer: 'Das kleinste lesbare Raster misst 29×29 Perlen: 21×21 Datenmodule eines Version-1-QR-Codes plus ein zwingender weißer Rand (Ruhezone) von 4 Perlen rundherum – passend für genau eine Standard-Steckplatte (29×29).',
        },
        {
            question: 'Warum wird mein QR-Code-Muster größer als 29×29 Perlen?',
            answer: 'Lange URLs oder eine höhere Fehlerkorrektur benötigen größere QR-Versionen (25×25 oder 29×29 Module zuzüglich Rand). Eine kurze Webadresse oder knapper Text hält das Muster auf einer Platte kompakt.',
        },
        {
            question: 'Welche Bügelperlen-Farben erkennt die Handykamera zuverlässig?',
            answer: 'Verwenden Sie deckende, kontrastreiche Paare wie Tiefschwarz auf hellem Weiß. Vermeiden Sie transparente, glitzernde, nachtleuchtende oder helle Pastellperlen, da diese den Kontrast für den Scanner verschlechtern.',
        },
        {
            question: 'Wie teste und bügle ich einen QR-Code, ohne dass er unlesbar wird?',
            answer: 'Legen Sie ein weißes Blatt Papier unter die klare Steckplatte und scannen Sie die noch ungebügelten Perlen vorab mit dem Smartphone. Bügeln Sie anschließend bei mittlerer, trockener Hitze gleichmäßig, ohne schwarze Punkte zu stark in weiße Felder zu verschmelzen.',
        },
    ],
    fr: [
        {
            question: 'Quelle est la taille minimale d’un QR code en perles qui reste scannable ?',
            answer: 'La grille minimale mesure 29×29 perles : 21×21 modules pour un QR code Version 1 plus une bordure blanche obligatoire (zone calme) de 4 perles sur chaque côté, ce qui tient exactement sur une plaque standard 29×29.',
        },
        {
            question: 'Pourquoi mon modèle de QR code dépasse-t-il 29×29 perles ?',
            answer: 'Les URL longues ou un niveau de correction d’erreurs plus élevé augmentent la densité du code (25×25 modules ou plus avant la marge). Raccourcissez le lien ou le texte pour tenir sur une seule plaque.',
        },
        {
            question: 'Quelles couleurs de perles fonctionnent le mieux pour la lecture par smartphone ?',
            answer: 'Choisissez deux couleurs opaques très contrastées, idéalement noir mat sur fond blanc pur. Évitez les perles translucides, pailletées, métalliques ou pastel qui réduisent le contraste sous l’appareil photo.',
        },
        {
            question: 'Comment tester et repasser un QR code en perles sans nuire au scan ?',
            answer: 'Glissez une feuille blanche sous la plaque transparente et scannez les perles avant même de les repasser. Utilisez ensuite un fer sec à chaleur moyenne pour conserver des carrés nets sans baver sur la marge blanche.',
        },
    ],
    ja: [
        {
            question: 'スマホで読み取れるアイロンビーズQRコードの最小サイズは？',
            answer: '最小サイズは29×29粒です。バージョン1のQRデータ（21×21）の周囲に読み取り必須の白い余白（クワイエットゾーン）を上下左右4粒ずつ加えた構成で、標準の29×29プレート1枚にぴったり収まります。',
        },
        {
            question: '29×29粒より大きいQRコード図案になるのはなぜですか？',
            answer: 'URLやテキストが長い場合や誤り訂正レベルを上げた場合、データ領域が25×25以上に増えます。1枚のプレートに収めたい場合は短いリンクや簡潔な文字列をご使用ください。',
        },
        {
            question: 'カメラで確実に認識されるビーズの色選びのコツは？',
            answer: '黒と白など、明暗差のはっきりした不透明色の組み合わせが最も安定します。半透明・ラメ入り・蓄光・パステル系同士はコントラストが下がり読み取りに失敗しやすくなります。',
        },
        {
            question: '読み取れる状態でアイロン掛けする手順と注意点は？',
            answer: '透明プレートの下に白い紙を敷いて、アイロン前にまずスマホで読み取れるかテストしてください。溶かす際は中温のドライ設定で、四角いドットが白マスへ潰れすぎないよう均等に仕上げるのがポイントです。',
        },
    ],
};
