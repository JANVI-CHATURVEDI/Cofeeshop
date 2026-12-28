/**
 * Downloads the curated photography set and writes optimised, responsive WebP
 * assets into public/images. Run with `npm run optimize:images`.
 *
 * Sources: Unsplash (unsplash.com/license), Pexels (pexels.com/license),
 * StockSnap (stocksnap.io/license) and the original bg.png hero supplied with
 * the first version of this project.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const unsplash = (id, w = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=max&w=${w}&q=88&fm=jpg`;
const stocksnap = (id) => `https://cdn.stocksnap.io/img-thumbs/960w/${id}.jpg`;
const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`;

const SOURCES = {
  localHero: 'local:bg.png',
  u02: unsplash('1442512595331-e89e73853f31'),
  u04: unsplash('1447933601403-0c6688de566e'),
  u06: unsplash('1521017432531-fbd92d768814'),
  u07: unsplash('1559925393-8be0ec4767c8'),
  u08: unsplash('1495474472287-4d71bcdd2085'),
  u09: unsplash('1461023058943-07fcbe16d735'),
  u10: unsplash('1512568400610-62da28bc8a13'),
  u11: unsplash('1514432324607-a09d9b4aefdd'),
  u12: unsplash('1498804103079-a6351b050096'),
  u13: unsplash('1461988091159-192b6df7054f'),
  u14: unsplash('1541167760496-1628856ab772'),
  u15: unsplash('1453614512568-c4024d13c247'),
  u16: unsplash('1445116572660-236099ec97a0'),
  u17: unsplash('1504753793650-d4a2b783c15e'),
  u18: unsplash('1525610553991-2bede1a236e2'),
  u20: unsplash('1518057111178-44a106bad636'),
  u21: unsplash('1485808191679-5f86510681a2'),
  u23: unsplash('1572442388796-11668a67e53d'),
  u24: unsplash('1570968915860-54d5c301fa9f'),
  u25: unsplash('1497515114629-f71d768fd07c'),
  u27: unsplash('1515442261605-65987783cb6a'),
  u28: unsplash('1442550528053-c431ecb55509'),
  u29: unsplash('1555507036-ab1f4038808a'),
  u30: unsplash('1509440159596-0249088772ff'),
  u31: unsplash('1509365465985-25d11c17e812'),
  u33: unsplash('1606313564200-e75d5e30476c'),
  u34: unsplash('1514228742587-6b1558fcca3d'),
  u35: unsplash('1481391319762-47dff72954d9'),
  u38: unsplash('1587734195503-904fca47e0e9'),
  u41: unsplash('1580933073521-dc49ac0d4e6a'),
  u46: unsplash('1494314671902-399b18174975'),
  s01: stocksnap('V7HJ1MBGUP'),
  s02: stocksnap('6B1SUAYDO1'),
  s04: stocksnap('MD4L58LL1E'),
  s05: stocksnap('UURYRCF9I6'),
  s06: stocksnap('Q1KHHDXXZT'),
  s08: stocksnap('LQ33FE82WJ'),
  s10: stocksnap('O97MUX3RBS'),
  s13: stocksnap('CCMIOPCSJP'),
  s14: stocksnap('BDA4708962'),
  p02: pexels(312418),
  p03: pexels(585750),
  p04: pexels(1002740),
  p05: pexels(1233528),
  p06: pexels(2074122),
  p09: pexels(894695),
  p10: pexels(1833766),
  p11: pexels(4350052),
};

/**
 * name -> { src, widths, crop?: { left, top, width, height } | { removeBottom } }
 * Images are never upscaled beyond their source and every output is WebP.
 */
const OUTPUTS = [
  // Hero — original project asset, cropped to remove the generator mark.
  { name: 'hero-espresso', src: 'localHero', widths: [960, 1920], removeBottom: 470, quality: 82 },
  { name: 'hero-espresso-mobile', src: 'localHero', widths: [720], removeBottom: 470, quality: 80 },

  // Editorial & brand storytelling
  { name: 'pour-over-ritual', src: 'u02', widths: [640, 1280] },
  { name: 'origin-cherries', src: 's13', widths: [640, 1280] },
  { name: 'origin-sack', src: 's14', widths: [640, 1280] },
  { name: 'roaster-cooling', src: 'p09', widths: [640, 1280] },
  { name: 'roaster-machine', src: 'u13', widths: [640, 1280] },
  { name: 'barista-pour', src: 's01', widths: [640, 1280] },
  { name: 'copper-kettle', src: 's02', widths: [640, 1280] },
  { name: 'brew-station', src: 's04', widths: [640, 1280] },
  { name: 'cafe-dark', src: 'u06', widths: [640, 1280] },
  { name: 'cafe-tiles', src: 'u15', widths: [640, 1280] },
  { name: 'cafe-bright', src: 'p04', widths: [640, 1280] },
  { name: 'cafe-window', src: 'u16', widths: [640, 1280] },
  { name: 'cafe-exterior', src: 'u07', widths: [640, 1280] },
  { name: 'team-baristas', src: 'p11', widths: [640, 1280] },
  { name: 'community-cheers', src: 'u08', widths: [640, 1280] },
  { name: 'lifestyle-flare', src: 'p10', widths: [640, 1280] },
  { name: 'lifestyle-cafe-crowd', src: 'u18', widths: [640, 1280] },
  { name: 'lifestyle-flatlay', src: 'p06', widths: [640, 1280] },
  { name: 'lifestyle-cups', src: 'u12', widths: [640, 1280] },
  { name: 'lifestyle-steam', src: 'u20', widths: [640, 1280] },
  { name: 'lifestyle-takeaway', src: 's06', widths: [640, 1280] },
  { name: 'steam-cup', src: 'u25', widths: [640, 1280] },
  { name: 'coffee-extraction', src: 'u27', widths: [640, 1280] },

  // Product leads & supporting gallery frames
  { name: 'house-blend', src: 's08', widths: [640, 1280] },
  { name: 'baba-budangiri', src: 'p03', widths: [640, 1280] },
  { name: 'araku-natural', src: 's10', widths: [640, 1280] },
  { name: 'kodagu-honey', src: 'u38', widths: [640, 1280] },
  { name: 'wayanad-peaberry', src: 'u28', widths: [640, 1280] },
  { name: 'winter-bloom', src: 'u41', widths: [640, 1280] },
  { name: 'beans-macro', src: 'u04', widths: [640, 1280] },
  { name: 'beans-light', src: 'u41', widths: [640, 1280] },
  { name: 'signature-latte', src: 'p02', widths: [640, 1280] },
  { name: 'latte-pour', src: 'u14', widths: [640, 1280] },
  { name: 'latte-saucer', src: 'u23', widths: [640, 1280] },
  { name: 'cardamom-filter', src: 'u46', widths: [640, 1280] },
  { name: 'filter-crema', src: 'u11', widths: [640, 1280] },
  { name: 'cold-brew-tonic', src: 'p05', widths: [640, 1280] },
  { name: 'iced-coffee', src: 'u09', widths: [640, 1280] },
  { name: 'iced-pour', src: 'u17', widths: [640, 1280] },
  { name: 'jaggery-cappuccino', src: 's05', widths: [640, 1280] },
  { name: 'latte-beans', src: 'u10', widths: [640, 1280] },
  { name: 'takeaway-latte', src: 's06', widths: [640, 1280] },
  { name: 'butter-croissant', src: 'u29', widths: [640, 1280] },
  { name: 'bread-crust', src: 'u30', widths: [640, 1280] },
  { name: 'cardamom-bun', src: 'u31', widths: [640, 1280], quality: 58 },
  { name: 'brownie', src: 'u33', widths: [640, 1280] },
  { name: 'chocolates', src: 'u35', widths: [640, 1280] },
  { name: 'stoneware-cup', src: 'u34', widths: [640, 1280] },
  { name: 'cup-saucer', src: 'u21', widths: [640, 1280] },
  { name: 'brew-kit', src: 's04', widths: [640, 1280] },
];

const cacheDir = path.resolve('.image-cache');
const outDir = path.resolve('public/images');
await fs.mkdir(cacheDir, { recursive: true });
await fs.mkdir(outDir, { recursive: true });

async function loadSource(src) {
  if (src.startsWith('local:')) {
    return fs.readFile(path.resolve(src.slice(6)));
  }
  const cacheFile = path.join(cacheDir, `${src.split('/').pop().split('?')[0]}`);
  try {
    return await fs.readFile(cacheFile);
  } catch {
    const res = await fetch(src, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`Download failed (${res.status}): ${src}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(cacheFile, buf);
    return buf;
  }
}

let totalBytes = 0;
for (const item of OUTPUTS) {
  const src = SOURCES[item.src];
  if (!src) throw new Error(`Unknown source key: ${item.src}`);
  const input = await loadSource(src);
  let pipeline = sharp(input).rotate();
  if (item.removeBottom) {
    const meta = await pipeline.metadata();
    pipeline = sharp(await pipeline.toBuffer()).extract({
      left: 0,
      top: 0,
      width: meta.width,
      height: meta.height - item.removeBottom,
    });
  }
  for (const width of item.widths) {
    const out = path.join(outDir, `${item.name}-${width}.webp`);
    const info = await pipeline
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: item.quality ?? 78, effort: 5 })
      .toFile(out);
    totalBytes += info.size;
    console.log(`${item.name}-${width}.webp  ${(info.size / 1024).toFixed(0)} KB  ${info.width}x${info.height}`);
  }
}
console.log(`\nTotal written: ${(totalBytes / 1024 / 1024).toFixed(2)} MB across ${OUTPUTS.reduce((n, o) => n + o.widths.length, 0)} files.`);
