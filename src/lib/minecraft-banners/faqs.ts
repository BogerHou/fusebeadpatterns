import type { SiteLocale } from '../i18n/locales';
import type { BannerMode } from './routes';

export type BannerFaqItem = {
    question: string;
    answer: string;
};

export const bannerFaqHeading: Record<SiteLocale, string> = {
    en: 'Minecraft banner questions',
    de: 'Häufige Fragen zu Minecraft-Bannern',
    fr: 'Questions sur les bannières Minecraft',
    ja: 'マイクラ旗デザインのよくある質問',
};

export const bannerFaqs: Record<SiteLocale, Record<BannerMode, readonly BannerFaqItem[]>> = {
    en: {
        designer: [
            {
                question: 'How many pattern layers can a Minecraft banner have in Survival vs. Creative?',
                answer: 'A crafting loom in Survival mode allows up to 6 pattern layers per banner, with each layer costing one dye plus any required banner pattern item. Using /give commands in Creative mode allows up to 16 layers.',
            },
            {
                question: 'Can you undo a mistake or duplicate a finished banner in Survival?',
                answer: 'Yes. Use a finished banner on a water-filled cauldron to wash off the top layer (the dye is not refunded). To copy a Survival banner with 6 or fewer layers, combine it with a blank banner of the exact same base color in a crafting table.',
            },
            {
                question: 'Can I put a custom Minecraft banner design on a shield?',
                answer: 'Yes. Craft a banner together with a shield in both Java Edition and Bedrock Edition. Bold geometric motifs and high-contrast borders stay clearest once scaled down onto the shield face.',
            },
        ],
        letters: [
            {
                question: 'Do Minecraft banner letters stay within the Survival 6-layer loom cap?',
                answer: 'Yes. Single-banner alphabet recipes stay within 6 loom layers so every letter can be crafted in Survival mode without commands. Wider letters can optionally use two side-by-side banner panels.',
            },
            {
                question: 'Which banner color combinations are easiest to read from far away?',
                answer: 'Pair high-contrast dyes between the background and the letter, such as white on black, black on white, or yellow on dark blue. Low-contrast pastel shades blur together across chunks or on shields.',
            },
            {
                question: 'How do you add spaces between words on a Minecraft banner sign?',
                answer: 'Leave a 1-block gap on the wall or hang a blank banner matching your background color between words so multi-word shop signs and castle labels read cleanly.',
            },
        ],
    },
    de: {
        designer: [
            {
                question: 'Wie viele Ebenen sind am Webstuhl im Überlebensmodus vs. Kreativmodus möglich?',
                answer: 'Im Überlebensmodus erlaubt der Webstuhl maximal 6 Musterebenen pro Banner (jeweils 1 Farbstoff plus ggf. eine Bannervorlage). Im Kreativmodus sind per /give-Befehl bis zu 16 Ebenen möglich.',
            },
            {
                question: 'Kann man ein einzelnes Muster im Überlebensmodus entfernen oder Banner kopieren?',
                answer: 'Ja. Mit einem wassergefüllten Kessel lässt sich die oberste Ebene wieder abwaschen (Farbstoff geht dabei verloren). Banner mit bis zu 6 Ebenen lassen sich auf der Werkbank mit einem leeren Banner derselben Grundfarbe duplizieren.',
            },
            {
                question: 'Lässt sich ein selbst gestaltetes Minecraft-Banner auf einen Schild übertragen?',
                answer: 'Ja. Kombiniere dein fertiges Banner auf der Werkbank mit einem Schild (Java und Bedrock Edition). Kräftige geometrische Formen mit hohem Kontrast bleiben auf der kleineren Schildfläche am deutlichsten erkennbar.',
            },
        ],
        letters: [
            {
                question: 'Passen alle Minecraft-Banner-Buchstaben in das Limit von 6 Webstuhl-Ebenen?',
                answer: 'Ja. Alle Einzelbanner-Buchstaben bleiben innerhalb von 6 Ebenen und lassen sich ohne Befehle im Überlebensmodus weben. Breitere Buchstaben können wahlweise auf zwei nebeneinander hängende Banner verteilt werden.',
            },
            {
                question: 'Welche Farbkombinationen sind für Bannerschilder aus der Ferne am besten lesbar?',
                answer: 'Nutze starke Helligkeitskontraste wie Weiß auf Schwarz, Schwarz auf Weiß oder Gelb auf Dunkelblau. Ähnliche Pastelltöne verschwimmen auf große Entfernung oder auf einem Schild schnell.',
            },
            {
                question: 'Wie setzt man Leerzeichen zwischen Wörtern bei einer Banner-Schrift?',
                answer: 'Lasse einen Block Abstand zwischen zwei Wörtern oder hänge ein unbedrucktes Banner in der jeweiligen Hintergrundfarbe dazwischen, damit mehrteilige Schriftzüge sauber lesbar bleiben.',
            },
        ],
    },
    fr: {
        designer: [
            {
                question: 'Combien de couches un métier à tisser accepte-t-il en Survie vs Créatif ?',
                answer: 'En mode Survie, le métier à tisser limite chaque bannière à 6 couches de motifs maximum (1 teinture et éventuellement un motif de bannière par étape). En mode Créatif avec la commande /give, on peut monter jusqu’à 16 couches.',
            },
            {
                question: 'Comment corriger une erreur ou dupliquer une bannière en mode Survie ?',
                answer: 'Utilisez la bannière sur un chaudron rempli d’eau pour retirer uniquement la dernière couche appliquée (la teinture est perdue). Pour dupliquer une bannière de 6 couches ou moins, combinez-la dans l’établi avec une bannière vierge de la même couleur de base.',
            },
            {
                question: 'Peut-on appliquer un motif de bannière sur un bouclier dans Minecraft ?',
                answer: 'Oui, dans les éditions Java et Bedrock en assemblant la bannière et le bouclier sur l’établi. Les motifs géométriques simples et contrastés restent les plus lisibles après réduction sur le bouclier.',
            },
        ],
        letters: [
            {
                question: 'Les lettres sur bannière respectent-elles la limite de 6 couches en Survie ?',
                answer: 'Oui. Chaque lettre sur une bannière simple respecte le plafond de 6 étapes du métier à tisser pour être réalisable en Survie sans commande. Certaines lettres larges peuvent aussi s’afficher sur deux panneaux côte à côte.',
            },
            {
                question: 'Quelles paires de couleurs restent les plus lisibles de loin ?',
                answer: 'Privilégiez un fort contraste entre le fond et la lettre : blanc sur noir, noir sur blanc ou jaune sur bleu foncé. Les tons pastel proches deviennent vite flous à distance ou sur un bouclier.',
            },
            {
                question: 'Comment espacer plusieurs mots sur un panneau en bannières ?',
                answer: 'Laissez un bloc vide entre les mots ou placez une bannière unie de la couleur de fond pour séparer clairement chaque mot sur votre mur.',
            },
        ],
    },
    ja: {
        designer: [
            {
                question: 'サバイバルとクリエイティブで旗に重ねられる模様の上限は何層ですか？',
                answer: 'サバイバルモードの機織り機（ローム）では最大6層まで模様を重ねられます（1層ごとに染料1つと必要な模様アイテムを消費）。クリエイティブモードの `/give` コマンドでは最大16層まで指定可能です。',
            },
            {
                question: 'サバイバルで模様をやり直したり、完成した旗を複製したりできますか？',
                answer: '水入りの大釜に旗を使うと、一番最後に付けた模様を1層だけ洗い落とせます（染料は戻りません）。6層以下のサバイバル用の旗は、作業台で同じ地色の無地の旗と並べることで複製できます。',
            },
            {
                question: '作ったマイクラの旗デザインを盾（シールド）に貼れますか？',
                answer: 'はい。Java版・統合版（Bedrock）ともに作業台で盾と完成した旗をクラフトして模様を反映できます。盾は表示が縮小されるため、太めでコントラストの強い幾何学模様が最も見やすく仕上がります。',
            },
        ],
        letters: [
            {
                question: '文字バナーはサバイバルの6層制限内で作れますか？',
                answer: 'はい。1本タイプの文字レシピはいずれも6層以内に収まっており、コマンドなしのサバイバルモードでそのまま作成できます。横幅が広い文字向けに2本構成のパネルも選べます。',
            },
            {
                question: '遠くからでも読みやすい旗の配色は？',
                answer: '黒地に白文字、白地に黒文字、紺地に黄色など、背景と文字の明暗差が大きい配色が見やすくおすすめです。似た色のパステル調は離れると判別しにくくなります。',
            },
            {
                question: '複数の単語を並べるとき、単語間のスペースはどう入れますか？',
                answer: '文字と文字の間に1ブロック分の隙間を空けるか、背景色と同じ無地の旗を1本挟むと、看板や拠点名の単語の区切りがはっきりします。',
            },
        ],
    },
};
