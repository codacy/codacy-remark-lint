// tslint:disable:no-expression-statement
import test from 'ava';
import * as fs from 'fs';
import * as path from 'path';
import { shippedPlugins } from './shipped-plugins';

test('shipped plugins cover every remark and retext dependency that loads', (t) => {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8')
  ) as { readonly dependencies: Readonly<Record<string, string>> };
  const direct = Object.keys(pkg.dependencies).filter((name) =>
    /^(remark|retext)-/.test(name)
  );
  const loadable = direct.filter((name) => {
    try {
      require(name);
      return true;
    } catch (error) {
      return false;
    }
  });
  const missing = loadable.filter((name) => !shippedPlugins.has(name));
  t.deepEqual(missing, []);
});

test('every shipped plugin is installed and loads', (t) => {
  for (const [name, load] of shippedPlugins) {
    t.true(fs.existsSync(path.join(process.cwd(), 'node_modules', name)), name);
    t.truthy(load(), name);
  }
});
