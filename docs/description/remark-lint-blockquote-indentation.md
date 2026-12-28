[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when block quotes are indented too much or
too little.

## Recommendation

CommonMark specifies that when block quotes are used the `>` markers can be
followed by an optional space.
No space at all arguably looks rather ugly:

```markdown
>Mars and
>Venus.
```

There is no specific handling of more that one space, so if 5 spaces were
used after `>`, then indented code kicks in:

```markdown
>     neptune()
```

Due to this, it’s recommended to configure this rule with `2`.

## Options

Configuration (TypeScript type).

###### Type

```ts
type Options = number | 'consistent'
```