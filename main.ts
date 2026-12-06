// Sum up 6 December 2026 world news in one image.
// Entry for make.fun bounty news-image-20261206.
// The image is entry.png beside this file: a newspaper front page
// for Sunday 6 December 2026, with six stories from that day.
// This program only copies that image to the output path, so the
// run is deterministic: the same bytes every time, with no network.

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { statSync, readFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const dst = join(outDir, 'entry.png');

// Copy the finished image to the grader's output location.
copyFileSync(src, dst);

// Local gate check: the image must be a PNG or JPEG, at most
// 1 MiB and at most 1024 by 1024 pixels. Report it on stderr
// so a local run shows a problem before submission.
const bytes = statSync(dst).size;
const head = readFileSync(dst).subarray(0, 32);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isPng && !isJpeg) console.error('entry.png is neither a PNG nor a JPEG');
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1 MiB cap`);
// PNG width and height live in the IHDR chunk, bytes 16-23.
if (isPng) {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height}, over the 1024 cap`);
  else console.error(`entry.png is ${width}x${height}, within the cap`);
}
console.error(`copied entry.png (${bytes} bytes) to ${dst}`);
