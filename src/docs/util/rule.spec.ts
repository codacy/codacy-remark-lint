// tslint:disable:no-expression-statement
import test from 'ava';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import ruleSync from './rule';

test('description keeps the README recommendation and fix, with links resolved', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rule-doc-'));
  fs.writeFileSync(
    path.join(dir, 'index.js'),
    '/**\n * @fileoverview\n *   Warn for violating emphasis markers.\n */\n'
  );
  fs.writeFileSync(
    path.join(dir, 'package.json'),
    JSON.stringify({ description: 'Emphasis marker' })
  );
  fs.writeFileSync(
    path.join(dir, 'README.md'),
    [
      '# remark-lint-emphasis-marker',
      '',
      '## Fix',
      '',
      '[`remark-stringify`][github-remark-stringify] formats emphasis.',
      '',
      '## Examples',
      '',
      'Not included.',
      '',
      '[github-remark-stringify]: https://example.com/stringify',
      ''
    ].join('\n')
  );

  const rule = ruleSync(dir);
  fs.rmSync(dir, { recursive: true, force: true });

  t.true(rule?.description.startsWith('Warn for violating emphasis markers.'));
  t.true(rule?.description.includes('## Fix'));
  t.true(
    rule?.description.includes(
      '[`remark-stringify`](https://example.com/stringify)'
    )
  );
  t.false(rule?.description.includes('Not included.'));
});
