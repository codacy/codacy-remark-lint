[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when extra whitespace is used between hashes and
content in headings.

## Recommendation

One space is required and more than one space has no effect.
Due to this, it’s recommended to turn this rule on.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats headings with one space.