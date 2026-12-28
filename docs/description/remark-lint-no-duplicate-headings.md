[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when the same text is used in multiple headings.

## Recommendation

Headings having unique text helps screen reader users,
who typically use “jump to heading” features to navigate within a page,
which reads headings out loud.

It also helps because often headings receive automatic unique IDs,
and when the same heading text is used,
they are suffixed with a number based on where they are positioned in the
document,
which makes linking to them prone to changes.