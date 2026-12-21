const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync('C:/Users/konta/Documents/opencode/homeassistant/hyggespil-hacs/tools/secrets/github.json', 'utf8'));
const H = { Authorization: 'Bearer ' + c.token.trim(), Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'hyggespil' };
const base = 'https://api.github.com/repos/allanpersson/hyggespil-android';
const root = 'C:/Users/konta/Documents/opencode/homeassistant/hyggespil-android';
const [message, ...files] = process.argv.slice(2);
if (!message || !files.length) { console.error('brug: node push_android_commit.js "besked" fil1 fil2 ...'); process.exit(1); }
const api = async (p, method = 'GET', body) => {
  const r = await fetch(base + p, { method, headers: H, body: body ? JSON.stringify(body) : undefined });
  const t = await r.text();
  if (!r.ok) throw new Error(`${method} ${p}: ${r.status} ${t.slice(0, 300)}`);
  return t ? JSON.parse(t) : null;
};
(async () => {
  const ref = await api('/git/ref/heads/main');
  const parent = ref.object.sha;
  const baseCommit = await api('/git/commits/' + parent);
  const tree = [];
  for (const f of files) {
    const data = fs.readFileSync(path.join(root, f));
    const blob = await api('/git/blobs', 'POST', { content: data.toString('base64'), encoding: 'base64' });
    tree.push({ path: f, mode: '100644', type: 'blob', sha: blob.sha });
    console.log('blob', f, blob.sha.slice(0, 7));
  }
  const newTree = await api('/git/trees', 'POST', { base_tree: baseCommit.tree.sha, tree });
  const commit = await api('/git/commits', 'POST', { message, tree: newTree.sha, parents: [parent] });
  await api('/git/refs/heads/main', 'PATCH', { sha: commit.sha, force: false });
  console.log('pushet', files.length, 'filer i commit', commit.sha.slice(0, 7));
})().catch(e => { console.error(String(e)); process.exit(1); });
