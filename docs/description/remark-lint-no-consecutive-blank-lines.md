[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when multiple blank lines are used.

## Recommendation

More than one blank line has no effect between blocks.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) adds exactly one blank line
between any block.
It has a `join` option to configure more complex cases.