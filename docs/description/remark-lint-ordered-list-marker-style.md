[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when ordered list markers are inconsistent.

## Recommendation

Parens for list markers were not supported in markdown before CommonMark.
While they should work in most places now,
not all markdown parsers follow CommonMark.
So it’s recommended to prefer dots.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats ordered lists with
dots by default.
Pass `bulletOrdered: ')'` to always use parens.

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
type Style = '.' | ')'
```