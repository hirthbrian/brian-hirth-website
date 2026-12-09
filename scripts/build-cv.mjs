// Prints the /cv/en/ and /cv/fr/ pages from dist/ to one-page A4 PDFs in public/.
// Run with `npm run cv` (builds first). Needs Google Chrome installed; set CHROME to override the path.
import { execFile } from 'node:child_process';
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { promisify } from 'node:util';

const root = resolve('dist');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const types = {
	'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
	'.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
};

if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome}; set CHROME to its path.`);

const server = createServer((req, res) => {
	let file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
	if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
	if (!file.startsWith(root) || !existsSync(file)) return res.writeHead(404).end();
	res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
	createReadStream(file).pipe(res);
});

await new Promise((done) => server.listen(0, '127.0.0.1', done));
const { port } = server.address();
// A throwaway profile, so headless Chrome never waits on the user's running Chrome.
const profile = mkdtempSync(join(tmpdir(), 'cv-chrome-'));

try {
	for (const lang of ['en', 'fr']) {
		const out = resolve(`public/CV_Brian_Hirth_${lang.toUpperCase()}.pdf`);
		// Async on purpose: a sync spawn would block the server Chrome is loading the page from.
		await promisify(execFile)(chrome, [
			'--headless', '--disable-gpu', `--user-data-dir=${profile}`, '--no-first-run', '--no-pdf-header-footer', '--virtual-time-budget=5000',
			`--print-to-pdf=${out}`, `http://127.0.0.1:${port}/cv/${lang}/`,
		], { timeout: 60_000 });
		console.log(`wrote ${out}`);
	}
} finally {
	server.close();
	rmSync(profile, { recursive: true, force: true });
}
