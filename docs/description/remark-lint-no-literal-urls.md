[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when GFM autolink literals are used.

## Recommendation

GFM autolink literals (just a raw URL) are a feature enabled by GFM.
They don’t work everywhere.
So,
it’s recommended to instead use regular autolinks (`<https://url>`) or full
links (`[text](url)`).

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) never generates GFM autolink
literals.
It always generates regular autolinks or full links.