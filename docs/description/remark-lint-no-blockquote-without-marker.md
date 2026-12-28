[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn for lazy lines in block quotes.

## Recommendation

Rules around lazy lines are not straightforward and visually confusing,
so it’s recommended to start each line with a `>`.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) adds `>` markers to every line
in a block quote.