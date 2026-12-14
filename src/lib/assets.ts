import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(process.cwd(), 'public');

export function hasAsset(path: string) {
  return existsSync(join(root, path));
}

export function imageAssets(directory: string): string[] {
  const base = '/assets/' + directory;
  const path = join(root, base);
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(webp|png|jpe?g|avif)$/i.test(entry.name))
    .map(({ name }) => name)
    .sort((first, second) => first.localeCompare(second, 'en', { numeric: true }))
    .map((name) => base + '/' + encodeURIComponent(name));
}

