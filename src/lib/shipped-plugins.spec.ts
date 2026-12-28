// tslint:disable:no-expression-statement
import test from 'ava';
import * as fs from 'fs';
import * as path from 'path';
import { shippedPlugins } from './shipped-plugins';

// Installed packages left out of the map: remark-cli is not a plugin, and
// remark-lint-no-inline-padding is a deprecated release with no code.
const notPlugins: ReadonlyArray<string> = [
  'remark-cli',
  'remark-lint-no-inline-padding'
];

test('shipped plugins cover every installed remark and retext package', (t) => {
  const installed = fs
    .readdirSync(path.join(process.cwd(), 'node_modules'))
    .filter((name) => /^(remark|retext)-/.test(name))
    .filter((name) => !notPlugins.includes(name))
    .sort();
  t.deepEqual([...shippedPlugins.keys()].sort(), installed);
});

test('every shipped plugin loads', (t) => {
  for (const [name, load] of shippedPlugins) {
    t.truthy(load(), name);
  }
});
