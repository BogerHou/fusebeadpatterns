# Fuse Bead Symbols PDF font

Renamed derivative subset merged from Noto Sans Mono, Noto Sans Math, and
Noto Sans Symbols 2 under the SIL Open Font License 1.1.
Copyright and license notices remain in the font and LICENSE.txt.
Covers printable ASCII and all palette symbol characters in public/palettes/*.csv.

Maintenance: run scripts/build-symbol-font.py with fonttools==4.60.1.
Use --check-only to verify; rebuilding requires --work-dir outside the repo.
This subset is fetched on demand only when an exported PDF requires non-Latin-1
bead symbols, never by page text or Next Image.
