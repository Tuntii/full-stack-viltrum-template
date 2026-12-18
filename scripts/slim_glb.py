#!/usr/bin/env python3
"""Slim a generated GLB for static/models: grayscale JPEG texture, 16-bit indices.

The page draws in two inks, so the texture's color is never used, only its lightness.
Usage: python3 scripts/slim_glb.py in.glb out.glb   (needs Pillow)
"""
import io, json, struct, sys
from PIL import Image


def main(src, dst):
    b = open(src, 'rb').read()
    jlen = struct.unpack_from('<I', b, 12)[0]
    j = json.loads(b[20:20 + jlen])
    bin_ = b[20 + jlen + 8:]
    views = [bin_[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in j['bufferViews']]

    idx = j['accessors'][j['meshes'][0]['primitives'][0]['indices']]
    v = j['bufferViews'][idx['bufferView']]
    if idx['componentType'] == 5125:
        n = idx['count']
        vals = struct.unpack_from(f'<{n}I', views[idx['bufferView']], idx.get('byteOffset', 0))
        assert max(vals) < 65536, 'too many vertices for 16-bit indices'
        views[idx['bufferView']] = struct.pack(f'<{n}H', *vals)
        idx['componentType'], idx['byteOffset'] = 5123, 0

    for im in j['images']:
        out = io.BytesIO()
        Image.open(io.BytesIO(views[im['bufferView']])).convert('L').save(out, 'JPEG', quality=82)
        views[im['bufferView']], im['mimeType'] = out.getvalue(), 'image/jpeg'

    blob = b''
    for i, data in enumerate(views):
        j['bufferViews'][i]['byteOffset'], j['bufferViews'][i]['byteLength'] = len(blob), len(data)
        blob += data + b'\0' * (-len(data) % 4)
    j['buffers'] = [{'byteLength': len(blob)}]
    js = json.dumps(j, separators=(',', ':')).encode()
    js += b' ' * (-len(js) % 4)
    total = 12 + 8 + len(js) + 8 + len(blob)
    with open(dst, 'wb') as f:
        f.write(struct.pack('<III', 0x46546C67, 2, total))
        f.write(struct.pack('<II', len(js), 0x4E4F534A) + js)
        f.write(struct.pack('<II', len(blob), 0x004E4942) + blob)
    print(f'{src}: {len(b)} -> {total} bytes')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
