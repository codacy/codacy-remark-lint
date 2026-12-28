[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when list item checkboxes violate a given
style.

## Recommendation

It’s recommended to set `options.checked` to `'x'` (a lowercase X) as it
prevents an extra keyboard press and `options.unchecked` to `'␠'` (a space)
to make all checkboxes align.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats checked checkboxes
using `'x'` (lowercase X) and unchecked checkboxes using `'␠'` (a space).

## Options

Configuration (TypeScript type).

###### Type

```ts
type Options = Styles | 'consistent'
```

## Styles

Styles (TypeScript type).

###### Fields

* `checked` (`'X'`, `'x'`, or `'consistent'`, default: `'consistent'`)
  — preferred style to use for checked checkboxes
* `unchecked` (`'␉'` (a tab), `'␠'` (a space), or `'consistent'`, default:
  `'consistent'`)
  — preferred style to use for unchecked checkboxes