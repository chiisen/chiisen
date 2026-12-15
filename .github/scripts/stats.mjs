import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = 'https://github-readme-stats.vercel.app/api';
const COMMON = 'username=chiisen&hide_title=true&hide_border=true';
const CARDS = {
  stats: `${BASE}?${COMMON}&show_icons=true&include_all_commits=true&line_height=21&bg_color=0,EC6C6C,FFD479,FFFC79,73FA79&theme=graywhite`,
  languages: `${BASE}/top-langs/?${COMMON}&layout=compact&bg_color=0,73FA79,73FDFF,D783FF&theme=graywhite`,
};

async function fetchCard(name, url, locale, marker, request) {
  // 重試時換用不同的快取鍵，保留原本的統計範圍。
  for (const cache of ['', '&cache_seconds=86400']) {
    const response = await request(`${url}${cache}&locale=${locale}`, { signal: AbortSignal.timeout(30000) });
    if (!response.ok || !response.headers.get('content-type')?.startsWith('image/svg+xml')) {
      throw new Error(`${name}: HTTP ${response.status}, expected SVG`);
    }
    const svg = (await response.text()).trim();
    // 服務失敗時也可能回傳 HTTP 200 的 SVG 錯誤卡。
    const errorCard = svg.includes('data-testid="message"');
    if (/^<svg\s/.test(svg) && svg.endsWith('</svg>') &&
        svg.includes(`data-testid="${marker}"`) && !errorCard) return svg;

    const reason = errorCard ? 'upstream error card' : `expected complete SVG with ${marker}`;
    const message = `${name}: invalid stats card (${reason})`;
    if (cache) throw new Error(`${message} after retry`);
    console.warn(`${message}, retrying`);
  }
}

export async function generateCards(directory, request = fetch) {
  const cards = [];
  for (const locale of ['cn', 'en']) {
    for (const [type, url] of Object.entries(CARDS)) {
      const name = `${type}-${locale}.svg`;
      const marker = type === 'stats' ? 'commits' : 'lang-name';
      cards.push([name, await fetchCard(name, url, locale, marker, request)]);
    }
  }
  await mkdir(directory, { recursive: true });
  for (const [name, svg] of cards) await writeFile(join(directory, name), svg + '\n');
}

if (import.meta.main) await generateCards(process.argv[2]);
