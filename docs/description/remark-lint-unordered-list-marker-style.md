[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when unordered list markers are inconsistent.

## Recommendation

Because asterisks can be used as a marker for more markdown constructs,
it’s recommended to use that for lists (and thematic breaks, emphasis,
strong) too.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats unordered lists with
asterisks by default.
Pass `bullet: '+'` or `bullet: '-'` to use a different marker.

## Options

Configuration (TypeScript type).

###### Type

```ts
type Options = Style | 'consistent'
```

## Style

Style (TypeScript type).

###### Type

```ts
type Style = '*' | '+' | '-'
```