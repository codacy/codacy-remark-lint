import fs from 'fs-extra';
import path from 'path';
import rule, { Rule } from './util/rule';

const remarkLintPath = './node_modules';

const defaultPresetRules: ReadonlyArray<string> = [
  'remark-preset-lint-consistent',
  'remark-preset-lint-recommended'
];

// Will keep here the rules we want to ignore for now (e.g., deprecated, not working, etc)

const ignoredRules: ReadonlyArray<string> = [
  'remark-lint-code',
  'remark-lint-code-eslint',
  'remark-lint-no-long-code',
  'remark-lint-no-repeat-punctuation',
  'remark-lint-no-url-trailing-slash',
  'remark-lint-books-links',
  // Needs network access to fetch each URL, which analyses do not have.
  'remark-lint-no-dead-urls'
];

export function getAllRules(): ReadonlyArray<Rule> {
  const parsedRules = fs
    .readdirSync(remarkLintPath)
    .filter((name) => /remark-lint-.*/.test(name))
    .map((basename: string) => {
      const base = path.resolve(remarkLintPath, basename);
      return rule(base);
    })
    .filter(
      (r) => r !== undefined && !ignoredRules.includes(r.ruleId)
    ) as ReadonlyArray<Rule>;

  return parsedRules;
}

// Rules a preset includes are its `remark-lint-*` dependencies. Reading
// package.json works for both CommonJS and ESM presets, unlike scanning index.js.
export function remarkPresetLintRecommended(): ReadonlyArray<string> {
  const defaultsList = defaultPresetRules.reduce(
    (listOfDefaultPatterns: ReadonlyArray<string>, preset: string) => {
      const packageJsonPath = path.join(remarkLintPath, preset, 'package.json');
      const presetPackage = JSON.parse(
        fs.readFileSync(packageJsonPath, 'utf8')
      ) as { readonly dependencies?: Readonly<Record<string, string>> };

      const presetRuleIds = Object.keys(
        presetPackage.dependencies || {}
      ).filter(
        (ruleId) =>
          ruleId.startsWith('remark-lint-') && !ignoredRules.includes(ruleId)
      );

      return listOfDefaultPatterns.concat(...presetRuleIds);
    },
    []
  );

  return defaultsList;
}
