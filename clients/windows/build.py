"""Build the offline x64 installer with a pinned, hash-verified Electron distribution."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import struct
import subprocess
import tempfile
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
VERSION = '45.8.3'
ZIP = f'electron-v{VERSION}-win32-x64.zip'
SHA256 = 'ecd177071a451c969516cc945187ea1c9dcd5c95804c852081e8d36a994c7600'
URL = f'https://github.com/electron/electron/releases/download/v{VERSION}/{ZIP}'


def digest(file):
    with file.open('rb') as handle:
        return hashlib.file_digest(handle, 'sha256').hexdigest()


def populate(source, distribution, web, build):
    with zipfile.ZipFile(distribution) as archive:
        archive.extractall(source)
    # Keep Electron's redistribution notices. Only the sample welcome app is omitted.
    (source / 'resources/default_app.asar').unlink(missing_ok=True)
    (source / 'electron.exe').rename(source / 'StudySpace.exe')
    app = source / 'resources/app'
    app.mkdir()
    for file in ['main.cjs', 'preload.cjs', 'policy.cjs']:
        shutil.copyfile(HERE / file, app / file)
    package = json.loads((HERE / 'package.json').read_text(encoding='utf8'))
    package['version'] = f'1.0.{build}'
    package.pop('scripts')
    (app / 'package.json').write_text(json.dumps(package), encoding='utf8')
    shutil.copytree(web, app / 'web')
    # Wrap the application's unchanged 192px PNG in an ICO container for Windows.
    png = (web / 'icon-192.png').read_bytes()
    header = struct.pack('<HHHBBBBHHII', 0, 1, 1, 192, 192, 0, 0, 1, 32, len(png), 22)
    (source / 'study.ico').write_bytes(header + png)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--out', type=Path, default=HERE / 'build')
    parser.add_argument('--electron-zip', type=Path)
    parser.add_argument('--makensis', default='makensis')
    args = parser.parse_args()
    out = args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    archive = args.electron_zip or out / ZIP
    if not args.electron_zip and not archive.exists():
        subprocess.run(['curl', '--fail', '--location', '--retry', '2', URL, '--output', archive], check=True)
    if digest(archive) != SHA256:
        raise SystemExit('Unexpected Electron SHA256. Check the archive before building.')
    with tempfile.TemporaryDirectory(prefix='study-windows-') as tmp:
        stage = Path(tmp)
        web = stage / 'web'
        subprocess.run(['node', '-e', 'require("./scripts/build-clients.cjs")(process.argv[1])', web],
                       cwd=ROOT, check=True)
        build = re.search(r'name="study-build" content="v(\d+)"', (web / 'index.html').read_text(encoding='utf8'))[1]
        source = stage / 'app'
        populate(source, archive, web, build)
        output = out / f'StudySpace-v{build}-Windows-x64-Setup.exe'
        subprocess.run([args.makensis, '-V2', '-INPUTCHARSET', 'UTF8',
                        f'-DSOURCE={source}', f'-DOUTPUT={output}', f'-DBUILD={build}',
                        HERE / 'setup.nsi'], cwd=HERE, check=True)
        checksum = digest(output) + '  ' + output.name + '\n'
        output.with_suffix('.exe.sha256').write_text(checksum, encoding='utf8')
        print(checksum, end='')


if __name__ == '__main__':
    main()
