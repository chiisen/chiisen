import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { generateCards } from './stats.mjs';

test('四張卡驗證成功才更新，最後一張回傳 HTTP 200 錯誤圖時保留原檔', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'profile-stats-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const headers = { 'content-type': 'image/svg+xml' };
  const card = (url, value) => new Response(
    `<svg xmlns="http://www.w3.org/2000/svg"><text data-testid="${url.includes('top-langs') ? 'lang-name' : 'commits'}">${value}</text></svg>`,
    { headers });
  await generateCards(dir, url => card(url, 'old'));
  const files = (await readdir(dir)).sort();
  assert.deepEqual(files, ['languages-cn.svg', 'languages-en.svg', 'stats-cn.svg', 'stats-en.svg']);
  await assert.rejects(generateCards(dir, url =>
    url.includes('top-langs') && url.endsWith('locale=en')
      ? new Response('<svg width="576"><text data-testid="message">Could not fetch total commits.</text></svg>', { headers })
      : card(url, 'new')), /languages-en.svg: invalid stats card/);
  for (const file of files) assert.match(await readFile(join(dir, file), 'utf8'), />old</);
});
