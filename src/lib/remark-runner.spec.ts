// tslint:disable:no-expression-statement
import test from 'ava';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { Configuration, EmptyConfiguration } from './codacy-configuration';
import run from './remark-runner';

test('run analysis when codacy config file is not found but has .remarkrc', async (t) => {
  const testsPath = path.join(
    process.cwd(),
    'test_samples/repositories/remark-config-file-simple'
  );
  const results = await run({
    getCodacyConfiguration: () => EmptyConfiguration,
    sourcePath: testsPath
  });

  t.deepEqual(results, [
    {
      file: 'README.md',
      line: 7,
      message:
        '[no-undefined-references] Unexpected reference to undefined definition, expected corresponding definition (`world`) for a link or escaped opening bracket (`\\[`) for regular text',
      patternId: 'remark-lint-no-undefined-references'
    },
    {
      file: 'README.md',
      line: 10,
      message:
        '[ordered-list-marker-value] Unexpected ordered list item value `2`, expected `1`',
      patternId: 'remark-lint-ordered-list-marker-value'
    },
    {
      file: 'README.md',
      line: 11,
      message:
        '[ordered-list-marker-value] Unexpected ordered list item value `3`, expected `1`',
      patternId: 'remark-lint-ordered-list-marker-value'
    }
  ]);
});

test('run analysis when codacy config file is found with only files', async (t) => {
  const testsPath = path.join(
    process.cwd(),
    'test_samples/repositories/remark-config-file'
  );
  const results = await run({
    getCodacyConfiguration: () => {
      const config: Configuration = { files: ['SUMMARY.md'] };
      return config;
    },
    sourcePath: testsPath
  });

  t.deepEqual(results, [
    {
      file: 'SUMMARY.md',
      line: 7,
      message:
        '[no-undefined-references] Unexpected reference to undefined definition, expected corresponding definition (`world`) for a link or escaped opening bracket (`\\[`) for regular text',
      patternId: 'remark-lint-no-undefined-references'
    },
    {
      file: 'SUMMARY.md',
      line: 10,
      message:
        '[ordered-list-marker-value] Unexpected ordered list item value `2`, expected `1`',
      patternId: 'remark-lint-ordered-list-marker-value'
    },
    {
      file: 'SUMMARY.md',
      line: 11,
      message:
        '[ordered-list-marker-value] Unexpected ordered list item value `3`, expected `1`',
      patternId: 'remark-lint-ordered-list-marker-value'
    }
  ]);
});

test('run analysis when codacy config file is found with files and patterns', async (t) => {
  const testsPath = path.join(
    process.cwd(),
    'test_samples/repositories/remark-config-file'
  );
  const results = await run({
    getCodacyConfiguration: () => {
      const config: Configuration = {
        config: { plugins: [['remark-lint-ordered-list-marker-value', 'one']] },
        files: ['SUMMARY.md']
      };
      return config;
    },
    sourcePath: testsPath
  });

  t.deepEqual(results, [
    {
      file: 'SUMMARY.md',
      line: 10,
      message:
        '[ordered-list-marker-value] Unexpected ordered list item value `2`, expected `1`',
      patternId: 'remark-lint-ordered-list-marker-value'
    },
    {
      file: 'SUMMARY.md',
      line: 11,
      message:
        '[ordered-list-marker-value] Unexpected ordered list item value `3`, expected `1`',
      patternId: 'remark-lint-ordered-list-marker-value'
    }
  ]);
});

test('footnotes are not reported as undefined references when the repo rc enables remark-gfm', async (t) => {
  const testsPath = path.join(
    process.cwd(),
    'test_samples/repositories/footnotes'
  );
  const results = await run({
    getCodacyConfiguration: () => EmptyConfiguration,
    sourcePath: testsPath
  });

  t.deepEqual(results, []);
});

test('run analysis of pattern plugins from a folder with no node_modules', async (t) => {
  const samplePath = path.join(
    process.cwd(),
    'test_samples/repositories/empty-urls'
  );
  const tmpPath = fs.mkdtempSync(path.join(os.tmpdir(), 'codacy-remark-lint-'));
  fs.copyFileSync(
    path.join(samplePath, 'remark-lint-no-empty-url.md'),
    path.join(tmpPath, 'remark-lint-no-empty-url.md')
  );
  fs.writeFileSync(
    path.join(tmpPath, 'codacyrc.json'),
    JSON.stringify({
      files: ['remark-lint-no-empty-url.md'],
      tools: [
        {
          name: 'remark-lint',
          patterns: [{ patternId: 'remark-lint-no-empty-url' }]
        }
      ]
    })
  );

  const results = await run({
    codacyConfigPath: path.join(tmpPath, 'codacyrc.json'),
    sourcePath: tmpPath
  });
  fs.rmSync(tmpPath, { recursive: true, force: true });

  t.is(results.length, 2);
  t.true(
    results.every(
      (result) =>
        'patternId' in result && result.patternId === 'remark-lint-no-empty-url'
    )
  );
});

test('run analysis of plugins named in a repository rc from a folder with no node_modules', async (t) => {
  const tmpPath = fs.mkdtempSync(path.join(os.tmpdir(), 'codacy-remark-lint-'));
  fs.writeFileSync(
    path.join(tmpPath, '.remarkrc'),
    JSON.stringify({ plugins: ['remark-lint-no-duplicate-headings'] })
  );
  fs.writeFileSync(path.join(tmpPath, 'duplicates.md'), '# Foo\n\n## Foo\n');

  const results = await run({ codacyConfigPath: '', sourcePath: tmpPath });
  fs.rmSync(tmpPath, { recursive: true, force: true });

  t.is(results.length, 1);
  t.is(
    results[0] && 'patternId' in results[0] ? results[0].patternId : undefined,
    'remark-lint-no-duplicate-headings'
  );
});

test('inline notes are not reported as undefined references by default', async (t) => {
  const tmpPath = fs.mkdtempSync(path.join(os.tmpdir(), 'codacy-remark-lint-'));
  fs.writeFileSync(
    path.join(tmpPath, 'notes.md'),
    'A sentence with an inline note ^[like this one] in it.\n'
  );

  const results = await run({ codacyConfigPath: '', sourcePath: tmpPath });
  fs.rmSync(tmpPath, { recursive: true, force: true });

  t.deepEqual(results, []);
});

test('footnotes are not reported as undefined references in a configured analysis', async (t) => {
  const testsPath = path.join(
    process.cwd(),
    'test_samples/repositories/footnotes'
  );
  const results = await run({
    getCodacyConfiguration: () => ({
      config: { plugins: ['remark-lint-no-undefined-references'] }
    }),
    sourcePath: testsPath
  });

  t.deepEqual(results, []);
});

test('configured analysis accepts plugins given as an object of options', async (t) => {
  const testsPath = path.join(
    process.cwd(),
    'test_samples/repositories/footnotes'
  );
  const results = await run({
    getCodacyConfiguration: () => ({
      config: { plugins: { 'remark-lint-no-undefined-references': true } }
    }),
    sourcePath: testsPath
  });

  t.deepEqual(results, []);
});

test('legacy list-item-indent values are translated to their replacements', async (t) => {
  const tmpPath = fs.mkdtempSync(path.join(os.tmpdir(), 'codacy-remark-lint-'));
  fs.writeFileSync(path.join(tmpPath, 'list.md'), '-   item\n-   two\n');
  const runWith = (value: string) =>
    run({
      getCodacyConfiguration: () => ({
        config: { plugins: [['remark-lint-list-item-indent', value]] }
      }),
      sourcePath: tmpPath
    });

  const legacy = await runWith('space');
  const current = await runWith('one');
  fs.rmSync(tmpPath, { recursive: true, force: true });

  t.deepEqual(legacy, current);
  t.true(legacy.length > 0);
});
