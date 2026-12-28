[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when top-level headings are used multiple times.

## Recommendation

Documents should almost always have one main heading,
which is typically a heading with a rank of `1`.

## Options

Configuration (TypeScript type).

###### Type

```ts
type Options = Depth
```

## Depth

Depth (TypeScript type).

###### Type

```ts
type Depth = 1 | 2 | 3 | 4 | 5 | 6
```