import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../aws-ecs-diagram.html', import.meta.url);
let html = readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
for (const tag of ['style', 'script']) {
  const [, source] = html.match(new RegExp(`<${tag}>(.*?)</${tag}>`, 's'));
  const hash = createHash('sha256').update(source).digest('base64');
  html = html.replace(new RegExp(`${tag}-src 'sha256-[^']+'`), `${tag}-src 'sha256-${hash}'`);
}
writeFileSync(file, html);
