const fs = require('fs');
const path = require('path');
const c = JSON.parse(fs.readFileSync('C:/Users/konta/Documents/opencode/homeassistant/hyggespil-hacs/tools/secrets/github.json', 'utf8'));
const H = { Authorization: 'Bearer ' + c.token.trim(), Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'hyggespil' };
const base = 'https://api.github.com/repos/allanpersson/hyggespil-android';
const root = 'C:/Users/konta/Documents/opencode/homeassistant/hyggespil-android';
const files = [
  'README.md', 'CHANGELOG.md', 'docs/play-store.md',
  'fastlane/metadata/android/en-US/title.txt',
  'fastlane/metadata/android/en-US/short_description.txt',
  'fastlane/metadata/android/en-US/full_description.txt',
  'fastlane/metadata/android/da-DK/title.txt',
  'fastlane/metadata/android/da-DK/short_description.txt',
  'fastlane/metadata/android/da-DK/full_description.txt',
];
for (const lang of ['en-US', 'da-DK']) {
  files.push(`fastlane/metadata/android/${lang}/images/icon.png`);
  files.push(`fastlane/metadata/android/${lang}/images/featureGraphic.png`);
  for (let i = 1; i <= 6; i++) files.push(`fastlane/metadata/android/${lang}/images/phoneScreenshots/0${i}.png`);
}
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
  }
  const newTree = await api('/git/trees', 'POST', { base_tree: baseCommit.tree.sha, tree });
  const commit = await api('/git/commits', 'POST', {
    message: 'Play Store: 0.2.174.4 med Annonceindstillinger og opdateret vejledning',
    tree: newTree.sha,
    parents: [parent],
  });
  await api('/git/refs/heads/main', 'PATCH', { sha: commit.sha, force: false });
  console.log('pushet', files.length, 'filer i commit', commit.sha.slice(0, 7));
})();
