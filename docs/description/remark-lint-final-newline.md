[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when a final line ending is missing.

## Recommendation

Turn this rule on.
See [StackExchange](https://unix.stackexchange.com/questions/18743) for more info.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify)
always adds final line endings.