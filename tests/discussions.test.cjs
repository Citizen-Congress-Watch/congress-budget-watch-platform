const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
for (const extension of ['.ts', '.tsx']) require.extensions[extension] = (module, filename) => {
  const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }, fileName: filename,
  });
  module._compile(result.outputText, filename);
};
const { discussionEntries, safeSourceUrl, meetingLabel } = require('../app/budget-detail/discussion-data.ts');
const Discussions = require('../app/budget-detail/proposal-discussions.tsx').default;
const records = require('../app/budget-detail/fixtures/discussion-preview.json').discussions;
const render = (items) => renderToStaticMarkup(React.createElement(Discussions, { records: items }));
test('multiple meetings sort by actual Taipei meeting date and use the Meeting record URL', () => {
  const entries = discussionEntries([...records].reverse());
  assert.equal(entries[0].meeting.id, '195');
  assert.match(meetingLabel(entries[0]), /2026\/08\/06.*黨團協商/);
  const html = render([...records].reverse());
  assert.ok(html.indexOf('2026/08/06') < html.indexOf('2026/08/14'));
  assert.match(html, /ppg.ly.gov.tw\/ppg\/sittings\/2026080548\/details/);
  assert.equal((html.match(/<details/g) || []).length, 2);
  assert.equal((html.match(/<details open/g) || []).length, 1);
});
test('keeps excerpt order and explicit omission markers; never infers a pending outcome', () => {
  const html = render(records);
  const blocks = records[0].excerpt.blocks;
  assert.ok(html.indexOf(blocks[0].text) < html.indexOf('（中略）'));
  assert.ok(html.indexOf('（中略）') < html.indexOf(blocks[2].text));
  assert.match(html, /本次會議：保留/);
  assert.doesNotMatch(html, /本次會議：通過/);
});
test('absent, malformed and entirely removed discussions render no section', () => {
  for (const value of [undefined, [], null, {}, [{ meeting: {}, excerpt: { blocks: [{ type: 'omission', marker: '⋯⋯' }] } }]]) assert.equal(render(value), '');
});
test('escapes source text and refuses executable source URLs', () => {
  assert.equal(safeSourceUrl('javascript:alert(1)'), undefined);
  assert.equal(safeSourceUrl('//example.com'), undefined);
  const record = structuredClone(records[0]);
  record.meeting.meetingRecordUrl = 'javascript:alert(1)';
  record.excerpt.blocks[0].text = '<script>alert(1)</script>';
  const html = render([record]);
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /href="javascript:/);
});
