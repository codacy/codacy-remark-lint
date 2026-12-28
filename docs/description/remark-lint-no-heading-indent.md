[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when headings are indented.

## Recommendation

There is no specific handling of indented headings (or anything else) in
markdown.
While it is possible to use an indent to headings on their text:

```markdown
   # Mercury
  ## Venus
 ### Earth
#### Mars
```

…such style is uncommon,
a bit hard to maintain,
and it’s impossible to add a heading with a rank of 5 as it would form
indented code instead.
So it’s recommended to not indent headings and to turn this rule on.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats headings without indent.