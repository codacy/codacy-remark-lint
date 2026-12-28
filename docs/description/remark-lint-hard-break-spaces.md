[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when spaces are used for hard breaks.
Either optionally spaces at all,
or more spaces than the needed 2.

## Recommendation

Less than two spaces do not create a hard breaks and more than two spaces
have no effect.
Due to this, it’s recommended to turn this rule on.

With CommonMark,
it is now possible to use a backslash (`\`) at the end of a line to create a
hard break.
It is now recommended to pass `allowSpaces: false`.