[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when GFM table cells are padded inconsistently.

## Recommendation

It’s recommended to use at least one space between pipes and content for
legibility of the markup (`'padded'`).

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) with
[`remark-gfm`](https://github.com/remarkjs/remark-gfm) formats all table cells as padded by
default.
Pass `tableCellPadding: false` to use a more compact style.

Aligning perfectly in all cases is not possible because whether characters
look aligned or not depends on where the markup is shown.
Some characters (such as emoji or Chinese characters) show smaller or bigger
in different places.
You can pass a `stringLength` function to `remark-gfm`,
to align better for your use case,
in which case this rule must be configured with the same `stringLength`.

## Options

Configuration (TypeScript type).

###### Properties

* `stringLength` (`(value: string) => number`, optional)
  — function to detect cell size
* `style` (`Style` or `'consistent'`, optional)
  — preferred style or whether to detect the first style

## Style

Style (TypeScript type).

* `'compact'`
  — prefer zero spaces between pipes and content
* `'padded'`
  — prefer at least one space between pipes and content

###### Type

```ts
type Style = 'compact' | 'padded'
```