[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when GFM table cells are aligned inconsistently.

## Recommendation

While aligning table dividers improves their legibility,
it is somewhat hard to maintain manually,
especially for tables with many rows.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) with
[`remark-gfm`](https://github.com/remarkjs/remark-gfm) aligns table cell dividers by default.
Pass `tablePipeAlign: false` to use a more compact style.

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