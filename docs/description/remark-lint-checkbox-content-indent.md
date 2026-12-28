[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when GFM tasklist checkboxes are followed by
more than one space.

## Recommendation

GFM allows zero or more spaces and tabs after checkboxes.
No space at all arguably looks rather ugly:

```markdown
* [x]Pluto
```

More that one space is superfluous:

```markdown
* [x]   Jupiter
```

Due to this, it’s recommended to turn this rule on.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats checkboxes and the
content after them with a single space between.