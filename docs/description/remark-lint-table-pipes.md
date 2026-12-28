[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when GFM table rows have no initial or
final cell delimiter.

## Recommendation

While tables don’t require initial or final delimiters (the pipes before the
first and after the last cells in a row),
it arguably does look weird without.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) with
[`remark-gfm`](https://github.com/remarkjs/remark-gfm) formats all tables with initial and final
delimiters.