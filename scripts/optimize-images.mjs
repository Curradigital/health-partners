import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, unlinkSync, statSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicRoot = path.join(root, 'public');
const backupRoot = path.join(root, '.local', 'image-originals');
const reportPath = path.join(root, 'reports', 'image-optimization.json');
const previous = existsSync(reportPath) ? JSON.parse(readFileSync(reportPath, 'utf8')).images : [];
const records = new Map(previous.map(item => [item.original, item]));
const replacements = new Map();
const hash = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
function run(command, args) {
  const result = spawnSync(command, args, { encoding: 'utf8', windowsHide: true });
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr);
  return result.stdout;
}
function inside(file, directory) {
  const relative = path.relative(directory, file);
  if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error(`Path outside ${directory}`);
}
mkdirSync(backupRoot, { recursive: true });
const files = [...walk(publicRoot), path.join(root, 'src', 'app', 'icon.png')].filter(file => /\.(png|jpe?g)$/i.test(file));
for (const file of files) {
  const relative = path.relative(root, file).replaceAll('\\', '/');
  const existing = records.get(relative);
  if (existing && existing.output === relative && existing.sha256 === hash(file)) continue;
  const backup = path.join(backupRoot, relative);
  inside(backup, backupRoot);
  mkdirSync(path.dirname(backup), { recursive: true });
  if (!existsSync(backup)) copyFileSync(file, backup);
  const preserveFormat = relative === 'public/og.jpg' || relative === 'src/app/icon.png';
  const output = preserveFormat ? file : file.replace(/\.(png|jpe?g)$/i, '.webp');
  const temporary = path.join(backupRoot, `optimized${path.extname(output)}`);
  const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', file])).streams[0];
  const maxSize = relative === 'src/app/icon.png' ? 192 : relative === 'public/og.jpg' ? 1200 : /logo|\/logos\//.test(relative) ? 1200 : 1920;
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-i', file, '-map_metadata', '-1', '-frames:v', '1', '-vf', `scale=w='min(${maxSize},iw)':h='min(${maxSize},ih)':force_original_aspect_ratio=decrease`];
  if (output.endsWith('.webp')) args.push('-c:v', 'libwebp', '-compression_level', '6', '-quality', '82', '-lossless', file.endsWith('.png') ? '1' : '0');
  else if (output.endsWith('.png')) args.push('-c:v', 'png', '-compression_level', '9');
  else args.push('-c:v', 'mjpeg', '-q:v', '3');
  run('ffmpeg', [...args, temporary]);
  const before = statSync(file).size;
  const after = statSync(temporary).size;
  // Keep a source if a lossless/compatible encode would increase its size.
  const selectedOutput = after < before ? output : file;
  if (after < before) copyFileSync(temporary, output);
  const outputRelative = path.relative(root, selectedOutput).replaceAll('\\', '/');
  records.set(relative, { original: relative, output: outputRelative, originalBytes: before, optimizedBytes: statSync(selectedOutput).size, originalWidth: probe.width, originalHeight: probe.height, sha256: hash(selectedOutput) });
  if (selectedOutput !== file) replacements.set(`/${path.relative(publicRoot, file).replaceAll('\\', '/')}`, `/${path.relative(publicRoot, output).replaceAll('\\', '/')}`);
}
// Update only asset paths, preserving concurrent layout work.
for (const file of walk(path.join(root, 'src')).filter(file => /\.(tsx?|css)$/.test(file))) {
  const before = readFileSync(file, 'utf8');
  let after = before;
  for (const [from, to] of replacements) after = after.replaceAll(from, to);
  if (after !== before) writeFileSync(file, after);
}
for (const [from] of replacements) {
  const source = path.join(publicRoot, from.slice(1));
  inside(source, publicRoot);
  // Originals were copied outside the deployable directory before conversion.
  unlinkSync(source);
}
const images = [...records.values()];
mkdirSync(path.dirname(reportPath), { recursive: true });
const totals = images.reduce((total, image) => ({ originalBytes: total.originalBytes + image.originalBytes, optimizedBytes: total.optimizedBytes + image.optimizedBytes }), { originalBytes: 0, optimizedBytes: 0 });
writeFileSync(reportPath, JSON.stringify({ tool: 'FFmpeg libwebp / mjpeg / png', ...totals, savedPercent: Number((100 * (1 - totals.optimizedBytes / totals.originalBytes)).toFixed(1)), images }, null, 2) + '\n');
console.log(`${images.length} images: ${(totals.originalBytes / 1048576).toFixed(2)} MB -> ${(totals.optimizedBytes / 1048576).toFixed(2)} MB (${(100 * (1 - totals.optimizedBytes / totals.originalBytes)).toFixed(1)}% smaller). Originals backed up in .local/image-originals.`);
