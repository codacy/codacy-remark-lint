[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when blank lines are missing.

## Recommendation

Blank lines are required in certain sometimes confusing cases.
So it’s recommended to always use blank lines between blocks.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) always uses blank lines
between blocks.
It has a `join` function to customize such behavior.

## Options

Configuration (TypeScript type).

###### Fields

* `exceptTightLists` (`boolean`, default: `false`)
  — allow omitting blank lines in list items