[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when consecutive whitespace is used in
a definition label.

## Recommendation

Definitions and references are matched together by collapsing whitespace.
Using more whitespace in labels might incorrectly indicate that they are of
importance.
Due to this, it’s recommended to use one space and turn this rule on.