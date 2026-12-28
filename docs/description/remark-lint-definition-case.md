[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when definition labels are not lowercase.

## Recommendation

Definitions and references are matched together regardless of casing.
Using uppercase in definition labels might incorrectly indicate that casing
is of importance.
Due to this, it’s recommended to use lowercase and turn this rule on.