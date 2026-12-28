[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when list item markers are indented.

## Recommendation

There is no specific handling of indented list items in markdown.
While it is possible to use an indent to align ordered lists on their marker:

```markdown
  1. Mercury
 10. Venus
100. Earth
```

…such a style is uncommon and hard to maintain as adding a 10th item
means 9 other items have to change (more arduous while unlikely would be
the 100th item).
So it is recommended to not indent items and to turn this rule on.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats all items without
indent.