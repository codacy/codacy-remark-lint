[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when fenced code markers are
inconsistent.

## Recommendation

Tildes are uncommon.
So it’s recommended to configure this rule with ``'`'``.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats fenced code with grave
accents by default.
Pass `fence: '~'` to always use tildes.

## Options

Configuration (TypeScript type).

###### Type

```ts
type Options = Marker | 'consistent'
```

## Marker

Marker (TypeScript type).

###### Type

```ts
type Marker = '`' | '~'
```