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

test('description drops the README table of contents and keeps only resolvable links', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rule-doc-'));
  fs.writeFileSync(
    path.join(dir, 'package.json'),
    JSON.stringify({ description: 'Example rule' })
  );
  fs.writeFileSync(
    path.join(dir, 'README.md'),
    [
      '# remark-lint-example',
      '',
      'Read [the usage notes][1] and [the guide][2]; see [Usage](#usage).',
      '',
      '```md',
      '[kept][1] and [Usage](#usage) inside a fence',
      '```',
      '',
      '<!-- START doctoc generated TOC please keep comment here -->',
      '- [Install](#install)',
      '  - [Via API](#via-api)',
      '- [API](#api)',
      '',
      '## Usage',
      '',
      '[1]: https://example.com/usage',
      '[2]:',
      '  https://example.com/guide'
    ].join('\n')
  );

  const rule = ruleSync(dir);
  fs.rmSync(dir, { recursive: true, force: true });

  t.true(
    rule?.description.includes('[the usage notes](https://example.com/usage)')
  );
  t.true(rule?.description.includes('[the guide](https://example.com/guide)'));
  t.true(rule?.description.includes('see Usage.'));
  t.false(rule?.description.includes('[Install](#install)'));
  t.false(rule?.description.includes('- [API]'));
  t.true(
    rule?.description.includes('[kept][1] and [Usage](#usage) inside a fence')
  );
});

test('description keeps the option types and leaves inline code and code-spanning links intact', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rule-doc-'));
  fs.writeFileSync(
    path.join(dir, 'package.json'),
    JSON.stringify({ description: 'Example rule' })
  );
  fs.writeFileSync(
    path.join(dir, 'README.md'),
    [
      '# remark-lint-example',
      '',
      'Use [`remark-stringify`][stringify] and write `[Text][text]` or `[Text][]`.',
      '',
      '## API',
      '',
      '### `Options`',
      '',
      'Configuration (TypeScript type).',
      '',
      '###### Type',
      '',
      '```ts',
      "type Options = Style | 'consistent'",
      '```',
      '',
      '### `Style`',
      '',
      '## Examples',
      '',
      'Not included.',
      '',
      '[stringify]: https://example.com/stringify'
    ].join('\n')
  );

  const rule = ruleSync(dir);
  fs.rmSync(dir, { recursive: true, force: true });

  t.true(
    rule?.description.includes(
      '[`remark-stringify`](https://example.com/stringify)'
    )
  );
  t.true(rule?.description.includes('`[Text][text]` or `[Text][]`'));
  t.true(rule?.description.includes("type Options = Style | 'consistent'"));
  t.false(rule?.description.includes('Not included.'));
});

test('description includes the types that the option types refer to', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rule-doc-'));
  fs.writeFileSync(
    path.join(dir, 'package.json'),
    JSON.stringify({ description: 'Example rule' })
  );
  fs.writeFileSync(
    path.join(dir, 'README.md'),
    [
      '# remark-lint-example',
      '',
      '## API',
      '',
      '### `Options`',
      '',
      '```ts',
      "type Options = Marker | 'consistent'",
      '```',
      '',
      '### `Marker`',
      '',
      '```ts',
      "type Marker = '*' | '_'",
      '```',
      '',
      '## Examples',
      '',
      'Not included.'
    ].join('\n')
  );

  const rule = ruleSync(dir);
  fs.rmSync(dir, { recursive: true, force: true });

  t.true(rule?.description.includes("type Marker = '*' | '_'"));
  t.false(rule?.description.includes('Not included.'));
});
