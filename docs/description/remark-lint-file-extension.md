[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn for unexpected file extensions.

## Recommendation

Use `md` as it’s the most common.
Also use `md` when your markdown contains common syntax extensions (such as
GFM, frontmatter, or math).
Do not use `md` for MDX: use `mdx` instead.

## Options

Configuration (TypeScript type).

###### Fields

* `allowExtensionless` (`boolean`, default: `true`)
  — allow no file extension such as `AUTHORS` or `LICENSE`
* `extensions` (`Extensions`, default: `['mdx', 'md']`)
  — allowed file extension(s)

## Extensions

File extension(s) (TypeScript type).

###### Type

```ts
type Extensions = Array<string> | string
```