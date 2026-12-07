// Writes public/meta.json with a fresh version id. react-clear-cache fetches it
// at runtime to detect a new deployment. This replaces the package's own CLI,
// which depends on an undeclared mkdirp and the deprecated uuid@3.
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const destination = process.argv[2] || './public/meta.json';
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, JSON.stringify({ version: randomUUID() }));
console.log(`${destination} has been saved with the latest version number`);
