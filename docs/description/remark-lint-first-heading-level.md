[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when the first heading has an unexpected rank.

## Recommendation

In most cases you’d want to first heading in a markdown document to start at
rank `1`.
In some cases a different rank makes more sense,
such as when building a blog and generating the primary heading from
frontmatter metadata,
in which case a value of `2` can be defined here or the rule can be turned
off.

## Options

Configuration (TypeScript type).

###### Type

```ts
type Options = 1 | 2 | 3 | 4 | 5 | 6
```