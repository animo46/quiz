"""Fetches the rivers and lakes for Rivers of the UK into uk/rivers.geojson, for tools/build-map.mjs.

They come from OpenStreetMap (© OpenStreetMap contributors, ODbL), by way of Overture Maps' monthly copy, which can be
read a piece at a time: only the pieces around the UK are downloaded. Needs Python with pyarrow, requests and shapely:

    pip install pyarrow requests shapely
    python3 tools/fetch-uk-rivers.py
"""

import io
import json
import re
from pathlib import Path

import pyarrow.parquet as pq
import requests
import shapely

BUCKET = 'https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/'
WEST, SOUTH, EAST, NORTH = -8.4, 49.8, 1.9, 61
OUT = Path(__file__).resolve().parent.parent / 'uk' / 'rivers.geojson'
session = requests.Session()


def listing(query):
    res = session.get(BUCKET + '?list-type=2&' + query, timeout=60)
    res.raise_for_status()
    return res.text


class RemoteFile(io.RawIOBase):
    """A file on the web, read in ranges."""

    def __init__(self, key, size):
        self.url, self.size, self.pos = BUCKET + key.replace('=', '%3D'), size, 0

    def readable(self):
        return True

    def seekable(self):
        return True

    def tell(self):
        return self.pos

    def seek(self, offset, whence=0):
        self.pos = offset + (0, self.pos, self.size)[whence]
        return self.pos

    def read(self, n=-1):
        if n < 0:
            n = self.size - self.pos
        if n == 0:
            return b''
        res = session.get(self.url, headers={'Range': f'bytes={self.pos}-{self.pos + n - 1}'}, timeout=120)
        res.raise_for_status()
        self.pos += len(res.content)
        return res.content


def features(key, size):
    file = pq.ParquetFile(RemoteFile(key, size), pre_buffer=True)
    meta = file.metadata
    column = {meta.schema.column(i).path: i for i in range(meta.num_columns)}
    for g in range(meta.num_row_groups):
        stats = {c: meta.row_group(g).column(column[f'bbox.{c}']).statistics for c in ('xmin', 'xmax', 'ymin', 'ymax')}
        if stats['xmin'].min > EAST or stats['xmax'].max < WEST or stats['ymin'].min > NORTH or stats['ymax'].max < SOUTH:
            continue
        for row in file.read_row_group(g, columns=['geometry', 'names.primary', 'class', 'subtype', 'bbox.xmin', 'bbox.ymin']).to_pylist():
            name = (row['names'] or {}).get('primary')
            if not name or not (WEST < row['bbox']['xmin'] < EAST and SOUTH < row['bbox']['ymin'] < NORTH):
                continue
            shape = shapely.from_wkb(row['geometry'])
            river = row['class'] == 'river' and shape.geom_type.endswith('LineString')
            lake = row['subtype'] == 'lake' and shape.geom_type.endswith('Polygon') and shape.area > 0.0003
            if river or lake:
                yield {'type': 'Feature', 'properties': {'name': name}, 'geometry': json.loads(shapely.to_geojson(shape))}


release = max(re.findall(r'<Prefix>release/([^<]+)/</Prefix>', listing('prefix=release/&delimiter=/')))
print(f'Overture release {release}')
files = listing(f'prefix=release/{release}/theme%3Dbase/type%3Dwater/')
found = []
for key, size in zip(re.findall('<Key>([^<]+)', files), re.findall('<Size>([^<]+)', files)):
    found += features(key, int(size))
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps({'type': 'FeatureCollection', 'features': found}))
print(f'Wrote {OUT}: {len(found)} rivers and lakes')
