const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync('C:/Users/konta/Documents/opencode/homeassistant/hyggespil-hacs/tools/secrets/github.json', 'utf8'));
const H = { Authorization: 'Bearer ' + c.token.trim(), Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'hyggespil' };
const base = 'https://api.github.com/repos/allanpersson/hyggespil-android';
const root = 'C:/Users/konta/Documents/opencode/homeassistant/hyggespil-android';
const filer = process.argv.slice(2);
(async () => {
  for (const f of filer) {
    const p = path.join(root, f);
    const indhold = fs.readFileSync(p);
    let sha;
    const nuv = await fetch(`${base}/contents/${encodeURI(f)}`, { headers: H });
    if (nuv.ok) sha = (await nuv.json()).sha;
    const r = await fetch(`${base}/contents/${encodeURI(f)}`, {
      method: 'PUT', headers: H,
      body: JSON.stringify({
        message: 'annoncer: ' + f,
        content: indhold.toString('base64'),
        branch: 'main',
        ...(sha ? { sha } : {}),
      }),
    });
    const j = await r.json();
    console.log(f, r.status, j.commit ? j.commit.sha.slice(0, 7) : j.message);
  }
})();
