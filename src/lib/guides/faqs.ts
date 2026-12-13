import type { SiteLocale } from '../i18n/locales';

export type GuideFaq = {
    question: string;
    answer: string;
};

export const guideFaqHeading: Record<SiteLocale, string> = {
    en: 'Frequently asked questions',
    de: 'Häufige Fragen',
    fr: 'Questions fréquentes',
    ja: 'よくある質問',
};

const guideFaqs: Record<string, Record<SiteLocale, readonly GuideFaq[]>> = {
    'beadifier-alternative': {
        en: [
            {
                question: 'Is Fuse Bead Patterns free without an account, and does it upload photos?',
                answer: 'Yes. The generator and bead editor run free in your browser with no account required, processing images locally on your device without uploading user photos.',
            },
            {
                question: 'What is the main difference compared with Eremes’s Beadifier?',
                answer: 'In addition to palette conversion and multi-board PDF output, Fuse Bead Patterns lets you paint, erase, fill, pick colors, Undo/Redo individual beads, save a reopenable .bead-pattern.json project file, and export PDF, SVG, PNG, JPG, XLSX, and Grid PNG.',
            },
            {
                question: 'Can I restrict a pattern to only the bead colors I own?',
                answer: 'Yes. Open Colors (or Colors and Manage Palettes on smaller screens) to turn off shades you do not own. Affected beads remap to enabled colors while preserving your existing hand-edited beads.',
            },
        ],
        de: [
            {
                question: 'Ist Fuse Bead Patterns kostenlos ohne Konto und bleiben Fotos lokal?',
                answer: 'Ja. Generator und Perlen-Editor laufen kostenlos ohne Registrierung direkt im Browser; deine Bilder werden lokal verarbeitet und nicht hochgeladen.',
            },
            {
                question: 'Worin unterscheidet sich das Tool von Beadifier von Eremes?',
                answer: 'Neben Paletten-Umwandlung und Mehrplatten-PDF bietet Fuse Bead Patterns Einzelperlen-Werkzeuge (Malen, Radieren, Füllen, Pipette, Rückgängig/Wiederholen), wiederöffenbare .bead-pattern.json-Projektdateien sowie Exporte als PDF, SVG, PNG, JPG, XLSX und Raster-PNG.',
            },
            {
                question: 'Kann ich eine Vorlage auf die Perlenfarben beschränken, die ich besitze?',
                answer: 'Ja. Öffne „Farben“ (bzw. „Farben“ und „Paletten verwalten“ auf kleinen Bildschirmen), um fehlende Farbtöne zu deaktivieren. Betroffene Perlen werden neu zugeordnet, während handbearbeitete Perlen erhalten bleiben.',
            },
        ],
        fr: [
            {
                question: 'Fuse Bead Patterns est-il gratuit sans compte, et les photos restent-elles locales ?',
                answer: 'Oui. Le générateur et l’éditeur fonctionnent gratuitement dans votre navigateur sans inscription, avec un traitement local sans téléverser vos photos.',
            },
            {
                question: 'Quelle est la principale différence avec le Beadifier d’Eremes ?',
                answer: 'En plus de la conversion et du PDF multi-plaques, Fuse Bead Patterns propose des outils perle par perle (dessiner, gommer, remplir, pipette, Annuler/Rétablir), des projets réouvrables .bead-pattern.json et des exports PDF, SVG, PNG, JPG, XLSX et PNG grille.',
            },
            {
                question: 'Puis-je limiter un modèle aux seules couleurs de perles que je possède ?',
                answer: 'Oui. Ouvrez « Couleurs » (ou « Couleurs » puis « Gérer les palettes » sur petit écran) pour désactiver les teintes absentes. Les perles concernées sont réaffectées sans effacer vos retouches manuelles.',
            },
        ],
        ja: [
            {
                question: '登録不要で無料ですか？画像はサーバーに送信されませんか？',
                answer: 'はい。アカウント登録なしでブラウザ上で無料利用でき、読み込んだ画像は端末内で処理されるため外部にアップロードされません。',
            },
            {
                question: 'EremesのBeadifierとの主な違いは何ですか？',
                answer: '画像変換と複数プレート対応PDFに加え、1マスごとの描画・消しゴム・塗りつぶし・スポイト・元に戻す/やり直し、再開可能な.bead-pattern.json保存、PDF・SVG・PNG・JPG・XLSX・マス目PNG書き出しに対応しています。',
            },
            {
                question: '手持ちのビーズ色だけに絞って変換できますか？',
                answer: 'はい。「色設定」（狭い画面では「色設定」から「パレット管理」）で持っていない色をオフにすると、手作業の修正を保ったまま有効な色へ再配置できます。',
            },
        ],
    },
    'mini-perler-beads': {
        en: [
            {
                question: 'How small are Mini Perler beads compared with standard Midi beads?',
                answer: 'Perler Mini beads measure 2.6 mm across, compared with 5 mm for standard Midi beads—allowing roughly twice the linear grid density within the same physical project width.',
            },
            {
                question: 'Do Mini Perler beads fit on standard Midi pegboards?',
                answer: 'No. Because Mini beads are narrower than 5 mm Midi beads, they require dedicated Mini pegboards with closer pin spacing.',
            },
            {
                question: 'Is there a ready-made Mini bead pattern I can download first?',
                answer: 'Yes. This guide includes an original downloadable Ghost pattern sized specifically for Perler Mini, complete with color numbers, bead counts, a printable chart, and an editable project file.',
            },
        ],
        de: [
            {
                question: 'Wie groß sind Mini-Perler-Perlen im Vergleich zu normalen Midi-Perlen?',
                answer: 'Perler Mini-Perlen haben einen Durchmesser von 2,6 mm gegenüber 5 mm bei Standard-Midi-Perlen – das ermöglicht etwa die doppelte Detaildichte pro Zentimeter.',
            },
            {
                question: 'Passen Mini-Perler-Perlen auf normale Midi-Steckplatten?',
                answer: 'Nein. Da Mini-Perlen schmaler als 5-mm-Midi-Perlen sind, benötigen sie eigene Mini-Steckplatten mit engerem Stiftabstand.',
            },
            {
                question: 'Gibt es eine kostenlose Mini-Vorlage zum direkten Testen?',
                answer: 'Ja. In dieser Anleitung findest du eine herunterladbare Original-Geist-Vorlage für Perler Mini samt Farbnummern, Perlenmengen, Druckdatei und bearbeitbarer Projektdatei.',
            },
        ],
        fr: [
            {
                question: 'Quelle est la taille des perles Perler Mini par rapport aux perles Midi ?',
                answer: 'Les perles Perler Mini mesurent 2,6 mm de diamètre contre 5 mm pour les perles Midi standard, ce qui double environ la finesse du détail sur une même largeur.',
            },
            {
                question: 'Les perles Mini sont-elles compatibles avec les plaques Midi standard ?',
                answer: 'Non. Leur diamètre réduit impose d’utiliser des plaques Mini dédiées dont les picots sont plus rapprochés que sur les plaques 5 mm.',
            },
            {
                question: 'Puis-je télécharger un modèle Mini prêt à l’emploi dans ce guide ?',
                answer: 'Oui. Ce guide inclut un modèle original de fantôme dimensionné pour Perler Mini avec codes couleurs, quantités, grille imprimable et fichier projet modifiable.',
            },
        ],
        ja: [
            {
                question: 'ミニアイロンビーズ（2.6mm）と通常サイズ（5mm）の大きさの違いは？',
                answer: 'Perler Miniは直径約2.6mm、標準のMidiは約5mmで、同じ仕上がり幅でも約2倍細かいドット密度で図案を組めます。',
            },
            {
                question: 'ミニビーズは通常の5mm用プレートに置けますか？',
                answer: 'いいえ。突起の間隔が異なるため、2.6mmのミニビーズには専用のミニサイズ用プレートが必要です。',
            },
            {
                question: 'すぐに試せるミニビーズ専用の無料図案はありますか？',
                answer: 'はい。このガイド内からPerler Mini向けに調整したオリジナルのおばけ図案（色番号・必要数・印刷用PDF・編集用プロジェクトファイル）をそのままダウンロードできます。',
            },
        ],
    },
    'perler-vs-hama-vs-artkal': {
        en: [
            {
                question: 'Are Perler, Hama Midi, and Artkal 5 mm beads identical?',
                answer: 'All three brands offer a 5 mm Midi class, but bead height, plastic wall thickness, color ranges, and melting speeds still differ by brand and series.',
            },
            {
                question: 'Can you mix Perler, Hama, and Artkal beads in the same pattern?',
                answer: 'Hard 5 mm series such as Perler, Hama Midi, and Artkal S are often used together cautiously, whereas soft Artkal R melts differently. Always review manufacturer guidance and test a small swatch first.',
            },
            {
                question: 'How do I convert an existing Perler chart to Hama or Artkal colors?',
                answer: 'Open any pattern in the editor, switch your target brand palette under Pattern Setup, and export an updated chart and bead list while keeping your board dimensions unchanged.',
            },
        ],
        de: [
            {
                question: 'Sind Perler, Hama Midi und Artkal 5 mm genau gleich?',
                answer: 'Alle drei Marken bieten 5-mm-Midi-Perlen an, unterscheiden sich aber in Höhe, Wandstärke, Farbauswahl und Schmelzverhalten je nach Serie.',
            },
            {
                question: 'Darf man Perler, Hama und Artkal in einem Motiv mischen?',
                answer: 'Feste 5-mm-Serien wie Perler, Hama Midi und Artkal S lassen sich teils vorsichtig kombinieren, während weiche Artkal R anders schmelzen. Beachte Herstellerhinweise und teste zuerst eine kleine Probe.',
            },
            {
                question: 'Wie wandle ich eine Perler-Vorlage in Hama- oder Artkal-Farben um?',
                answer: 'Öffne das Muster im Editor, wähle unter Vorlagen-Setup die gewünschte Markenpalette und exportiere Farbtabelle und Materialliste neu, ohne die Plattenmaße zu verändern.',
            },
        ],
        fr: [
            {
                question: 'Les perles Perler, Hama Midi et Artkal 5 mm sont-elles identiques ?',
                answer: 'Ces trois marques proposent un format Midi de 5 mm, mais la hauteur des perles, l’épaisseur des parois, les gammes de couleurs et la température de fusion varient selon la série.',
            },
            {
                question: 'Peut-on mélanger Perler, Hama et Artkal sur un même motif ?',
                answer: 'Les gammes rigides de 5 mm (Perler, Hama Midi, Artkal S) se combinent parfois avec prudence, tandis que la série souple Artkal R fond différemment. Vérifiez les conseils des fabricants et faites un petit test avant.',
            },
            {
                question: 'Comment convertir un modèle Perler vers Hama ou Artkal ?',
                answer: 'Ouvrez le modèle dans l’éditeur, changez la palette dans la configuration du modèle et exportez la nouvelle liste de couleurs sans modifier la taille des plaques.',
            },
        ],
        ja: [
            {
                question: 'パーラービーズ・ハマビーズ・アートカルの5mmサイズは完全に同じですか？',
                answer: 'いずれも公称5mmのMidiクラスを展開していますが、ビーズの高さや肉厚、展開色数、溶けやすさはメーカーやシリーズによって異なります。',
            },
            {
                question: '異なるブランドのアイロンビーズを同じ図案で混ぜて使えますか？',
                answer: 'パーラー・Hama Midi・Artkal Sのような硬質5mmシリーズは併用されることがありますが、軟質のArtkal Rなどは溶け方が異なります。メーカーの案内を確認し、小さな試し焼きを行ってください。',
            },
            {
                question: 'Perler図案をHamaやArtkalの色に変換するにはどうしますか？',
                answer: 'エディターで図案を開き、「図案設定」から使いたいブランドパレットに切り替えるだけで、プレート配置やマス目を保ったまま配色リストを書き出せます。',
            },
        ],
    },
    'how-to-iron-perler-beads': {
        en: [
            {
                question: 'What temperature and iron setting should I use for Perler beads?',
                answer: 'Use a dry household iron on a medium heat setting with steam turned completely off, always placed over proper ironing paper and handled by an adult.',
            },
            {
                question: 'How do I know when the beads are fused enough?',
                answer: 'Move the iron steadily in small circles until neighboring bead walls bond evenly through the translucent paper while the center holes remain open, without pressing one spot too long.',
            },
            {
                question: 'Why wait for the first side to cool before taking the piece off the pegboard?',
                answer: 'Letting the fused first side cool stiffens the plastic so the design lifts cleanly without pulling loose beads or warping pegboard pins before you iron the reverse side.',
            },
        ],
        de: [
            {
                question: 'Welche Bügeleisen-Einstellung wird für Bügelperlen empfohlen?',
                answer: 'Verwende ein trockenes Bügeleisen auf mittlerer Stufe mit ausgeschaltetem Dampf und lege immer geeignetes Bügelpapier zwischen Eisen und Perlen (Bedienung durch Erwachsene).',
            },
            {
                question: 'Woran erkenne ich, dass die Perlen richtig verschmolzen sind?',
                answer: 'Führe das Eisen in ruhigen Kreisbewegungen, bis sich die Ränder benachbarter Perlen durch das Papier sichtbar verbinden und die Löcher in der Mitte noch offen bleiben.',
            },
            {
                question: 'Warum sollte die erste Seite vor dem Abheben abkühlen?',
                answer: 'Durch das Abkühlen wird die verschmolzene Schicht stabil, sodass sich das Motiv sauber von den Stiften lösen lässt, bevor du die Rückseite mit Papier bügelst.',
            },
        ],
        fr: [
            {
                question: 'Quel réglage de fer utiliser pour les perles à repasser Perler ?',
                answer: 'Utilisez un fer sec à chaleur moyenne, fonction vapeur coupée, avec du papier à repasser adapté entre le fer et les perles, sous la manipulation d’un adulte.',
            },
            {
                question: 'Comment savoir si les perles sont suffisamment soudées ?',
                answer: 'Déplacez le fer par petits cercles réguliers jusqu’à voir les bords voisins se souder sous le papier translucide tout en gardant le centre des perles ouvert.',
            },
            {
                question: 'Pourquoi laisser refroidir la première face avant de retirer la plaque ?',
                answer: 'Le refroidissement rigidifie l’assemblage afin de décoller le motif sans arracher de perles ni déformer les picots, avant de repasser l’autre face sous papier.',
            },
        ],
        ja: [
            {
                question: 'アイロンビーズを溶かすときの適切な温度設定は？',
                answer: 'スチームをオフにしたドライアイロンを中温に設定し、必ず専用のアイロンペーパーを挟んで大人が作業してください。',
            },
            {
                question: 'ちょうどよくくっついた見分け方は？',
                answer: '一か所に押し当てず小さな円を描くように動かし、紙越しに隣り合うビーズのフチが均一につながり、真ん中の穴が少し残る程度が目安です。',
            },
            {
                question: 'なぜ片面を冷ましてからプレートを外すのですか？',
                answer: '少し冷ますことで樹脂が固まり、ビーズが外れたりプレートの突起が熱で曲がったりするのを防ぎながら安全に裏返して裏面を仕上げられます。',
            },
        ],
    },
    'perler-beads-for-beginners': {
        en: [
            {
                question: 'What basic supplies does a beginner need for a first fuse bead design?',
                answer: 'Start with matching-size beads and pegboard (such as 5 mm Midi), a printable grid pattern with a color list, ironing paper, and an adult-operated dry iron; tweezers and trays are optional helpers.',
            },
            {
                question: 'How many beads fit on one standard 29 × 29 Midi pegboard?',
                answer: 'A single 29 × 29 square Midi pegboard holds 841 peg positions, but most small designs leave empty background spaces—for instance, the starter bat pattern uses 252 beads across three colors.',
            },
            {
                question: 'Should beginners start with a ready-made pattern or convert a photo?',
                answer: 'Starting with a small 3-color ready-made pattern makes counting rows, verifying bead quantities, and practicing even ironing much easier before tackling detailed photo conversions.',
            },
        ],
        de: [
            {
                question: 'Welches Grundzubehör brauchen Anfänger für das erste Projekt?',
                answer: 'Du benötigst zueinander passende Perlen und eine Steckplatte derselben Größe (z. B. 5 mm Midi), eine Zählvorlage mit Farbliste, Bügelpapier sowie ein Bügeleisen (für Erwachsene). Pinzette und Schälchen sind hilfreiche Extras.',
            },
            {
                question: 'Wie viele Perlen passen auf eine Standard-Midi-Platte (29 × 29)?',
                answer: 'Eine quadratische 29 × 29-Midi-Platte hat 841 Stifte, doch kleine Motive lassen viele Felder frei – die Fledermaus-Einstiegsvorlage braucht zum Beispiel nur 252 Perlen in drei Farben.',
            },
            {
                question: 'Sollten Anfänger eher eine fertige Vorlage nutzen oder ein Foto umwandeln?',
                answer: 'Mit einer kleinen fertigen 3-Farb-Vorlage lassen sich Abzählen, Farbzuordnung und gleichmäßiges Bügeln deutlich entspannter üben als direkt mit detailreichen Fotomustern.',
            },
        ],
        fr: [
            {
                question: 'De quel matériel de base un débutant a-t-il besoin pour commencer ?',
                answer: 'Prévoyez des perles et une plaque compatibles du même format (par ex. Midi 5 mm), un modèle chiffré avec sa liste de couleurs, du papier à repasser et un fer sec manipulé par un adulte.',
            },
            {
                question: 'Combien de perles tient une plaque carrée Midi standard (29 × 29) ?',
                answer: 'Une plaque carrée 29 × 29 compte 841 picots, mais les petits motifs laissent des cases vides : le modèle chauve-souris de ce guide n’utilise par exemple que 252 perles en trois couleurs.',
            },
            {
                question: 'Vaut-il mieux débuter avec un modèle prêt ou convertir une photo ?',
                answer: 'Commencer avec un petit modèle à 3 couleurs facilite le comptage des rangs, le tri des perles et l’apprentissage du repassage avant de passer aux portraits issus de photos.',
            },
        ],
        ja: [
            {
                question: '初心者が最初に揃えるべき基本の道具は何ですか？',
                answer: '同じ規格（標準の5mm Midiなど）のビーズと専用プレート、色番号付き図案、アイロンペーパー、大人が扱うドライアイロンが必要です。ピンセットや仕分けトレイがあるとさらに作業しやすくなります。',
            },
            {
                question: '標準的な29×29のLプレートには何個ビーズが乗りますか？',
                answer: '29×29マスで合計841本の突起がありますが、背景の空白を残す図案がほとんどです。このガイドのコウモリ図案（3色）は合計252個で作れます。',
            },
            {
                question: '最初は写真変換と既存図案のどちらから始めるのがおすすめですか？',
                answer: 'まずは色数が少ない3色程度の完成図案から始めると、マスの数え方・色番号の確認・アイロン掛けの加減を失敗なく練習できます。',
            },
        ],
    },
};

export function getGuideFaqs(slug: string, locale: SiteLocale = 'en'): readonly GuideFaq[] {
    return guideFaqs[slug]?.[locale] ?? [];
}
