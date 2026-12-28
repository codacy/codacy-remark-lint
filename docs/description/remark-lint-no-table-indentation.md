[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when GFM tables are indented.

## Recommendation

There is no specific handling of indented tables (or anything else) in
markdown.
So it’s recommended to not indent tables and to turn this rule on.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) with
[`remark-gfm`](https://github.com/remarkjs/remark-gfm) formats all tables without indent.