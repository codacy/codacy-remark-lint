[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when thematic breaks (horizontal rules) are
inconsistent.

## Recommendation

Rules consist of a `*`, `-`, or `_` character,
which occurs at least three times with nothing else except for arbitrary
spaces or tabs on a single line.
Using spaces, tabs, or more than three markers is unnecessary work to type
out.
As asterisks can be used as a marker for more markdown constructs,
it’s recommended to use that for rules (and lists, emphasis, strong) too.
So it’s recommended to pass `'***'`.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats rules with `***` by
default.
There are three settings to control rules:

* `rule` (default: `'*'`) — marker
* `ruleRepetition` (default: `3`) — repetitions
* `ruleSpaces` (default: `false`) — use spaces between markers

## Options

Configuration (TypeScript type).

* `'consistent'`
  — detect the first used style and warn when further rules differ
* `string` (example: `'** * **'`, `'___'`)
  — thematic break to prefer

###### Type

```ts
type Options = string | 'consistent'
```