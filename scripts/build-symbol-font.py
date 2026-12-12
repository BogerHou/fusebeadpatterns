"""Reproducible, SIL OFL 1.1 symbol & ASCII font for PDF bead charts.

Replaces the legacy proprietary MonoFont module with a minimal merged subset of
Noto Sans Mono, Noto Sans Math and Noto Sans Symbols 2 covering printable ASCII
and every symbol present in public/palettes/*.csv.

Run with fonttools==4.60.1. Upstream assets stay in --work-dir outside this
checkout; application builds do not download fonts or run Python.
"""
import argparse
import io
import json
from hashlib import sha256
from pathlib import Path
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'public/fonts/fuse-bead-symbols'
PALETTES_DIR = ROOT / 'public/palettes'
FONT_FILE = 'FuseBeadSymbols-Regular.ttf'
FAMILY = 'Fuse Bead Symbols'
POSTSCRIPT = 'FuseBeadSymbols-Regular'
REVISION = '66a36c8c94b1a5d992ee4e7f392fccfe4945767c'
SOURCES = [
    {
        'key': 'mono',
        'name': 'Noto Sans Mono',
        'repository': 'https://github.com/google/fonts',
        'revision': REVISION,
        'fontUrl': f'https://raw.githubusercontent.com/google/fonts/{REVISION}/ofl/notosansmono/NotoSansMono%5Bwdth%2Cwght%5D.ttf',
        'fontSha256': '2cb2adb378a8f574213e23df697050b83c54c27df465a2015552740b2769a081',
        'licenseUrl': f'https://raw.githubusercontent.com/google/fonts/{REVISION}/ofl/notosansmono/OFL.txt',
        'licenseSha256': 'cee9892f9f0cc8fe882c9e9537ee6a89621d86ee7ceaf70b02e2b2b1c25c061a',
        'license': 'SIL Open Font License 1.1',
    },
    {
        'key': 'math',
        'name': 'Noto Sans Math',
        'repository': 'https://github.com/google/fonts',
        'revision': REVISION,
        'fontUrl': f'https://raw.githubusercontent.com/google/fonts/{REVISION}/ofl/notosansmath/NotoSansMath-Regular.ttf',
        'fontSha256': '3f495fe933c06786e4d5f6d86b8ee70b6753a68ee3b9d87528726de0f6e2c47d',
        'licenseUrl': f'https://raw.githubusercontent.com/google/fonts/{REVISION}/ofl/notosansmath/OFL.txt',
        'license': 'SIL Open Font License 1.1',
    },
    {
        'key': 'symbols2',
        'name': 'Noto Sans Symbols 2',
        'repository': 'https://github.com/google/fonts',
        'revision': REVISION,
        'fontUrl': f'https://raw.githubusercontent.com/google/fonts/{REVISION}/ofl/notosanssymbols2/NotoSansSymbols2-Regular.ttf',
        'fontSha256': '7d5fb73b7ca67a6798101741f5d280a3d016a56a197afcd4199dbb57b4b82a21',
        'licenseUrl': f'https://raw.githubusercontent.com/google/fonts/{REVISION}/ofl/notosanssymbols2/OFL.txt',
        'license': 'SIL Open Font License 1.1',
    },
]


def digest(data: bytes) -> str:
    return sha256(data).hexdigest()


def inventory() -> str:
    chars = set(chr(i) for i in range(32, 127))
    for csv_path in sorted(PALETTES_DIR.glob('*.csv')):
        chars.update(csv_path.read_text(encoding='utf-8'))
    chars.discard('\n')
    chars.discard('\r')
    return ''.join(sorted(chars))


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--work-dir')
    parser.add_argument('--check-only', action='store_true')
    parser.add_argument('--rebuild', action='store_true', help='Intentionally replace this subset after a reviewed palette symbol change')
    args = parser.parse_args()

    from fontTools import __version__, merge, subset
    from fontTools.ttLib import TTFont
    from fontTools.varLib.instancer import instantiateVariableFont

    if __version__ != '4.60.1':
        raise ValueError('Use fonttools==4.60.1')

    characters = inventory()

    def verify(data: bytes) -> None:
        font = TTFont(io.BytesIO(data), recalcTimestamp=False)
        cmap = font.getBestCmap()
        missing = [char for char in characters if not cmap.get(ord(char))]
        if missing:
            raise ValueError(f'Missing PDF glyphs: {missing!r}')
        if font['name'].getDebugName(1) != FAMILY or font['name'].getDebugName(6) != POSTSCRIPT or 'fvar' in font:
            raise ValueError('Font identity mismatch')

    if args.check_only:
        lock = json.loads((DEST / 'source.json').read_text(encoding='utf-8'))
        data = (DEST / FONT_FILE).read_bytes()
        assert lock.get('sources') == SOURCES
        assert lock['characters'] == characters and lock['sha256'] == digest(data)
        assert lock['builderSha256'] == digest(Path(__file__).read_bytes())
        assert digest((DEST / 'LICENSE.txt').read_bytes()) == lock['licenseFileSha256']
        verify(data)
        print(json.dumps({'bytes': len(data), 'glyphs': len(characters), 'verified': True}))
        return

    if not args.work_dir:
        parser.error('--work-dir is required for first creation')
    work = Path(args.work_dir).resolve()
    if work == ROOT or ROOT in work.parents or (DEST.exists() and not args.rebuild):
        raise ValueError('Use a fresh outside work directory; do not overwrite an existing font')
    work.mkdir(parents=True, exist_ok=True)

    def download(url: str, name: str, expected: str | None, limit: int) -> bytes:
        path = work / name
        if not path.exists():
            with urllib.request.urlopen(url, timeout=60) as response:
                data = response.read(limit + 1)
            if len(data) > limit or (expected and digest(data) != expected):
                raise ValueError(f'Pinned upstream mismatch for {name}')
            path.write_bytes(data)
        data = path.read_bytes()
        if len(data) > limit or (expected and digest(data) != expected):
            raise ValueError(f'Pinned upstream mismatch for {name}')
        return data

    missing = set(ord(ch) for ch in characters)
    parts: list[str] = []
    copyright_lines: list[str] = []
    base_ofl_text = ''

    for src in SOURCES:
        key = src['key']
        raw_font = download(src['fontUrl'], f'{key}.bin', src['fontSha256'], 16 * 1024 * 1024)
        ofl_data = download(src['licenseUrl'], f'{key}-OFL.txt', src.get('licenseSha256'), 64 * 1024).decode('utf-8')
        copyright_lines.append(f"{src['name']}: {ofl_data.splitlines()[0].strip()}")
        if key == 'mono':
            base_ofl_text = ofl_data

        font = TTFont(io.BytesIO(raw_font), recalcTimestamp=False)
        if 'fvar' in font:
            axes = {a.axisTag: (400 if a.axisTag == 'wght' else 100) for a in font['fvar'].axes}
            instantiateVariableFont(font, axes, inplace=True)
        covered = missing & set(font.getBestCmap().keys())
        missing -= covered
        if not covered:
            continue
        options = subset.Options()
        options.name_IDs, options.name_legacy, options.name_languages = ['*'], True, ['*']
        options.recalc_timestamp = False
        options.hinting = False
        options.drop_tables += ['GPOS', 'GSUB', 'MATH', 'BASE', 'JSTF', 'GDEF', 'DSIG', 'STAT', 'vhea', 'vmtx', 'gasp']
        sub = subset.Subsetter(options=options)
        sub.populate(unicodes=covered)
        sub.subset(font)
        part_path = work / f'subset_{key}.ttf'
        font.save(part_path)
        parts.append(str(part_path))

    if missing:
        raise ValueError(f'Upstream fonts do not cover characters: {sorted(missing)}')

    merged = merge.Merger().merge(parts)
    names = {
        0: ' | '.join(copyright_lines),
        1: FAMILY,
        2: 'Regular',
        3: POSTSCRIPT + '-1',
        4: FAMILY + ' Regular',
        6: POSTSCRIPT,
        13: 'SIL Open Font License, Version 1.1 (see public/fonts/fuse-bead-symbols/LICENSE.txt)',
        14: 'https://openfontlicense.org',
        16: FAMILY,
        17: 'Regular',
        18: FAMILY + ' Regular',
        21: FAMILY,
        22: 'Regular',
        25: POSTSCRIPT,
    }
    for record in merged['name'].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding())

    stream = io.BytesIO()
    merged.save(stream)
    data = stream.getvalue()
    verify(data)

    license_text = (
        'Combined Copyright Notices for Fuse Bead Symbols (derivative subset)\n'
        + '\n'.join(f'- {line}' for line in copyright_lines)
        + '\n\n'
        + base_ofl_text
    ).encode('utf-8')

    DEST.mkdir(parents=True, exist_ok=True)
    (DEST / FONT_FILE).write_bytes(data)
    (DEST / 'LICENSE.txt').write_bytes(license_text)
    (DEST / 'source.json').write_text(json.dumps({
        'family': FAMILY,
        'postscriptName': POSTSCRIPT,
        'sources': SOURCES,
        'characters': characters,
        'sha256': digest(data),
        'bytes': len(data),
        'licenseFileSha256': digest(license_text),
        'fonttoolsVersion': __version__,
        'builderSha256': digest(Path(__file__).read_bytes()),
    }, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    (DEST / 'README.md').write_text('''# Fuse Bead Symbols PDF font

Renamed derivative subset merged from Noto Sans Mono, Noto Sans Math, and
Noto Sans Symbols 2 under the SIL Open Font License 1.1.
Copyright and license notices remain in the font and LICENSE.txt.
Covers printable ASCII and all palette symbol characters in public/palettes/*.csv.

Maintenance: run scripts/build-symbol-font.py with fonttools==4.60.1.
Use --check-only to verify; rebuilding requires --work-dir outside the repo.
This subset is fetched on demand only when an exported PDF requires non-Latin-1
bead symbols, never by page text or Next Image.
''', encoding='utf-8')
    print(json.dumps({'bytes': len(data), 'glyphs': len(characters), 'sha256': digest(data)}))


if __name__ == '__main__':
    main()
