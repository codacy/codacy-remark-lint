[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when line endings violate a given style.

## Recommendation

In Git projects, you can configure to automatically switch between line
endings based on who checks the repo out.
In other places, you may want to manually force that one or the other is
used.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) always uses Unix line endings.