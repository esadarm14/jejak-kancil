import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KONFIG } from '../js/konfig.js';

test('tautan yang dibagikan punya judul, keterangan, dan gambar pratinjau', () => {
  const html = readFileSync('index.html', 'utf8'), og = (n) => html.match(new RegExp(`property="og:${n}" content="([^"]+)"`))?.[1];
  for (const n of ['title', 'description', 'url', 'image']) assert.ok(og(n), n);
  assert.equal(og('url'), KONFIG.situs); assert.ok(og('image').startsWith(KONFIG.situs));
  const f = readFileSync(og('image').slice(KONFIG.situs.length)); assert.ok(f.length < 300_000, 'WhatsApp melewatkan gambar yang terlalu besar');
  assert.equal(f.readUInt16BE(0), 0xffd8);
});
