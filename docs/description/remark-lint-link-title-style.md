[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when link title markers violate a given style.

## Recommendation

Before CommonMark, parens for titles were not supported in markdown.
They should now work in most places.
Parens do look a bit weird as they’re inside more parens:
`[text](url (title))`.

In HTML, attributes are commonly written with double quotes.
Due to this, titles are almost exclusively wrapped in double quotes in
markdown, so it’s recommended to configure this rule with `'"'`.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) formats titles with double
quotes by default.
Pass `quote: "'"` to use single quotes.
There is no option to use parens.

## Options

Configuration (TypeScript type).

###### Type

```ts
type Options = Style | 'consistent'
```

## Style

Style (TypeScript type).

###### Type

```ts
type Style = '"' | '\'' | '()'
```