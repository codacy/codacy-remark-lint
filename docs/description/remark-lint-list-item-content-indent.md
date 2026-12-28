[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when the indent of list item content is not
consistent.

## Recommendation

The position of the first child in a list item matters.
Further children should align with it.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) aligns the content of items.