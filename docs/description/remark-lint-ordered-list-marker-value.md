[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when ordered list values are inconsistent.

## Recommendation

While `'single'` might be the smartest style,
as it makes it easier to move items around without having to renumber
everything and doesn’t have problems with aligning content of the 9th and
the 10th item,
it’s not used a lot and arguably looks unnatural.
`'one'` is like `'single'` but forces every list to start at `1`.
While not often needed,
starting lists at other values is sometimes useful.
So `'ordered'` is recommended,
although `'single'` is also a viable choice.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) retains the value of the first
item and increments further items by default.
Pass `incrementListMarker: false` to not increment further items.