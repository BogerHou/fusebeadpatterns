import type { SiteLocale } from '../i18n/locales';

export type LoomMakerFaqItem = {
    question: string;
    answer: string;
};

export type LoomMakerGuideCopy = {
    compareHeading: string;
    tableCaption: string;
    headers: readonly [string, string, string, string];
    rows: readonly [
        { label: string; cells: readonly [string, string, string] },
        { label: string; cells: readonly [string, string, string] },
    ];
    faqHeading: string;
    faqs: readonly LoomMakerFaqItem[];
};

export const loomMakerGuide: Record<SiteLocale, LoomMakerGuideCopy> = {
    en: {
        compareHeading: 'Miyuki Delica vs. round seed beads on a loom',
        tableCaption: 'Quick reference for choosing bead type and starting bead-shape aspect ratio in the loom maker.',
        headers: ['Bead type', 'Starting ratio', 'Loom finish', 'Best for'],
        rows: [
            {
                label: 'Miyuki Delica 11/0 (cylinder)',
                cells: ['1.0 (square)', 'Flat brick-like edges with tight column alignment', 'Crisp pixel art, lettering, and sharp geometric bracelets'],
            },
            {
                label: '11/0 round seed beads',
                cells: ['0.85–1.0 (verify with a sample)', 'Softer rounded texture with visible thread spacing', 'Traditional woven cuffs, gradients, and forgiving starter bands'],
            },
        ],
        faqHeading: 'Bead loom maker questions',
        faqs: [
            {
                question: 'How many warp threads do I need for a bead loom pattern?',
                answer: 'Use one more warp thread than the number of columns in your chart (columns + 1). An 11-column pattern needs 12 warp threads, and a 15-column cuff needs 16 warp threads.',
            },
            {
                question: 'What thread works best for warp and weft on a bead loom?',
                answer: 'Choose low-stretch beading thread such as FireLine, WildFire, or Miyuki/KO nylon beading thread. Avoid cotton sewing thread, which frays easily on warp tension. Pull warp threads taut like a guitar string without bowing the loom frame.',
            },
            {
                question: 'How do I weave a row on a bead loom so beads stay locked?',
                answer: 'Pick up the row of beads, pass the needle underneath all warp threads, press each bead upward into the slots between adjacent warp threads, and pass the needle back through every bead hole above the warp threads.',
            },
            {
                question: 'How do I finish and hide warp threads when removing a bracelet from the loom?',
                answer: 'First weave your weft tails back through 3–4 finished rows and trim cleanly. Cut the warp threads with generous tails at both ends, then weave them back into the beadwork or secure them inside slide-end tubes, cord ends, or an ultrasuede backing.',
            },
        ],
    },
    de: {
        compareHeading: 'Miyuki Delica vs. runde Rocailles auf dem Perlenwebrahmen',
        tableCaption: 'Schnellvergleich für Perlenart und Start-Verhältnis der Perlenform im Perlenwebmuster-Generator.',
        headers: ['Perlenart', 'Start-Verhältnis', 'Webbild', 'Am besten geeignet für'],
        rows: [
            {
                label: 'Miyuki Delica 11/0 (Zylinder)',
                cells: ['1,0 (quadratisch)', 'Glatte, ziegelartige Kanten ohne große Zwischenräume', 'Scharfe Pixelmotive, Schriftzüge und präzise geometrische Bänder'],
            },
            {
                label: 'Runde 11/0-Rocailles',
                cells: ['0,85–1,0 (mit Webprobe prüfen)', 'Weichere, klassische Textur mit leicht gerundeten Reihen', 'Traditionelle Webarmbänder, Farbverläufe und einsteigerfreundliche Projekte'],
            },
        ],
        faqHeading: 'Häufige Fragen zum Perlenwebmuster-Generator',
        faqs: [
            {
                question: 'Wie viele Kettfäden brauche ich für mein Perlenwebmuster?',
                answer: 'Immer einen Kettfaden mehr als die Spaltenzahl Ihrer Vorlage (Spalten + 1). Ein Muster mit 11 Spalten benötigt also 12 Kettfäden, ein breiteres Band mit 15 Spalten braucht 16 Kettfäden.',
            },
            {
                question: 'Welcher Faden eignet sich am besten als Kett- und Schussfaden?',
                answer: 'Verwenden Sie reißfestes, dehnungsarmes Perlen-Garn wie FireLine, WildFire oder KO/Miyuki-Nylonfaden. Herkömmliches Nähgarn aus Baumwolle scheuert leicht durch. Spannen Sie die Kettfäden straff, ohne den Rahmen zu verbiegen.',
            },
            {
                question: 'Wie webe ich eine Reihe auf dem Perlenwebrahmen richtig ein?',
                answer: 'Fädeln Sie alle Perlen der Reihe auf, führen Sie die Nadel unter den Kettfäden hindurch, drücken Sie jede Perle zwischen die Fäden nach oben und stechen Sie mit der Nadel oberhalb der Kettfäden wieder durch alle Perlen zurück.',
            },
            {
                question: 'Wie verarbeite ich die Kettfäden beim Abnehmen vom Webrahmen sauber?',
                answer: 'Vernähen Sie zuerst Anfangs- und Endfaden des Schusses über 3–4 Reihen hinweg. Schneiden Sie die Kettfäden mit ausreichend Überstand ab und vernähen Sie diese im Gewebe oder befestigen Sie Schiebeverschlüsse, Endkappen oder eine Rückseite aus Kunstleder.',
            },
        ],
    },
    fr: {
        compareHeading: 'Miyuki Delica vs rocailles rondes sur métier à perles',
        tableCaption: 'Repères rapides pour choisir vos perles et régler le rapport largeur/hauteur dans le générateur.',
        headers: ['Type de perles', 'Rapport initial', 'Rendu du tissage', 'Idéal pour'],
        rows: [
            {
                label: 'Miyuki Delica 11/0 (cylindriques)',
                cells: ['1,0 (carré)', 'Bords plats réguliers à alignement serré façon mosaïque', 'Motifs pixel art nets, lettrage et bracelets géométriques précis'],
            },
            {
                label: 'Rocailles rondes 11/0',
                cells: ['0,85–1,0 (à vérifier sur échantillon)', 'Aspect plus doux et arrondi avec un léger relief traditionnel', 'Manchettes classiques, dégradés souples et premiers projets accessibles'],
            },
        ],
        faqHeading: 'Questions sur le générateur pour métier à perles',
        faqs: [
            {
                question: 'Combien de fils de chaîne faut-il monter selon la grille ?',
                answer: 'Prévoyez toujours un fil de chaîne de plus que le nombre de colonnes de la grille (colonnes + 1). Une bande de 11 perles de large demande 12 fils de chaîne, et une grille de 15 colonnes en demande 16.',
            },
            {
                question: 'Quel fil choisir pour la chaîne et la trame sur un métier à perles ?',
                answer: 'Utilisez un fil à perler solide et peu extensible comme FireLine, WildFire ou du fil nylon KO/Miyuki. Évitez le fil à coudre en coton qui s’effiloche sous la tension. Tendez les fils fermement sans déformer les montants du métier.',
            },
            {
                question: 'Comment tisser un rang pour que les perles restent bien bloquées ?',
                answer: 'Enfilez les perles du rang, passez l’aiguille sous les fils de chaîne, poussez chaque perle vers le haut entre deux fils adjacents, puis repassez l’aiguille dans tous les trous au-dessus des fils de chaîne.',
            },
            {
                question: 'Comment rentrer les fils de chaîne propres après avoir coupé le tissage ?',
                answer: 'Rentrez d’abord les fils de trame dans 3 à 4 rangs déjà tissés. Coupez les fils de chaîne en laissant assez de marge, puis rentrez-les dans les perles ou fixez-les avec des embouts coulissants, des embouts à coller ou un ruban suédine.',
            },
        ],
    },
    ja: {
        compareHeading: 'デリカビーズと丸小ビーズの織り上がり比較',
        tableCaption: 'ビーズ織りの素材選びと、作成ツールでの「ビーズの縦横比」設定の目安です。',
        headers: ['ビーズの種類', '縦横比の目安', '織り上がりの特徴', 'おすすめの用途'],
        rows: [
            {
                label: 'デリカビーズ 11/0（シリンダー）',
                cells: ['1.0（正方形）', '側面が平らで隙間が少なく、タイルのように整然と並ぶ', 'ドット絵風の図柄、文字入りデザイン、幾何学模様のブレスレット'],
            },
            {
                label: '丸小ビーズ 11/0（ラウンド）',
                cells: ['0.85〜1.0（試し織りで調整）', '丸みのある柔らかな質感で、伝統的なビーズ織りらしい風合い', 'クラシカルな幅広ブレス、グラデーション、初心者の練習作品'],
            },
        ],
        faqHeading: 'ビーズ織り図案作成のよくある質問',
        faqs: [
            {
                question: '図案の列数に対して、たて糸は何本必要ですか？',
                answer: '常に「図案の横の列数 + 1本」のたて糸を張ります。横11列の図案ならたて糸12本、横15列の図案なら16本のたて糸が必要です。',
            },
            {
                question: 'たて糸とよこ糸にはどの糸を使うのが適していますか？',
                answer: 'FireLine、WildFire、KOやMIYUKI製のナイロンビーズステッチ糸など、伸びにくく摩擦に強い専用糸が向いています。木綿の縫い糸は切れやすいため避け、織り機がたわまない強さで張ってください。',
            },
            {
                question: 'ビーズが固定される正しい1段の織り方は？',
                answer: '1段分のビーズを針に通してすべてのたて糸の「下」をくぐらせ、各ビーズをたて糸とたて糸の間へ指で押し上げたうえで、今度はたて糸の「上」を通って同じビーズ穴へ針を戻します。',
            },
            {
                question: '織り機から外したあとのたて糸はどう始末すればよいですか？',
                answer: '外す前にまずよこ糸の端を3〜4段戻して始末します。たて糸は余裕を残して長めに切り、ビーズ本体へ織り戻して隠すか、スライド金具・コードエンド・ウルトラスエードの裏貼り等でまとめて仕上げます。',
            },
        ],
    },
};
