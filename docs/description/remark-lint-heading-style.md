[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when headings violate a given style.

## Recommendation

Setext headings are limited in that they can only construct headings with a
rank of one and two.
They do allow multiple lines of content where ATX only allows one line.
The number of used markers in their underline does not matter,
leading to either:

* 1 marker (`Hello\n-`),
  which is the bare minimum,
  and for rank 2 headings looks suspiciously like an empty list item
* using as many markers as the content (`Hello\n-----`),
  which is hard to maintain and diff
* an arbitrary number (`Hello\n---`), which for rank 2 headings looks
  suspiciously like a thematic break

Setext headings are also uncommon.
Using a sequence of hashes at the end of ATX headings is even more uncommon.
Due to this,
it’s recommended to use ATX headings, without closing hashes.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats headings as ATX by default.
The other styles can be configured with `setext: true` or `closeAtx: true`.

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
type Style = 'atx' | 'atx-closed' | 'setext'
```