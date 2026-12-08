const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve('build/client');
const assets = fs.readdirSync(path.join(root, 'assets')).filter(name => name.endsWith('.js'));
assert.ok(assets.some(name => name.startsWith('manifest-')), 'Built route manifest must exist');
for (const name of assets) {
  const source = fs.readFileSync(path.join(root, 'assets', name), 'utf8');
  assert.ok(!name.includes('discussion-preview') && !source.includes('routes/discussion-preview') && !source.includes('preview/budget-discussions'), `Preview route must not be emitted: ${name}`);
  assert.ok(!source.includes('審議過程・測試版預覽') && !source.includes('source_review_file_sha256'), `Demo payload must not be emitted: ${name}`);
}
console.log('Production bundle excludes the preview route and demo payload.');
