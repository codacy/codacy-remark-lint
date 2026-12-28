[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when the whitespace after list item markers violate
a given style.

## Recommendation

First some background.
The number of spaces that occur after list markers (`*`, `-`, and `+` for
unordered lists and `.` and `)` for unordered lists) and before the content
on the first line,
defines how much indentation can be used for further lines.
At least one space is required and up to 4 spaces are allowed.
If there is no further content after the marker then it’s a blank line which
is handled as if there was one space.
If there are 5 or more spaces and then content then it’s also seen as one
space and the rest is seen as indented code.

Regardless of ordered and unordered,
there are two kinds of lists in markdown,
tight and loose.
Lists are tight by default but if there is a blank line between two list
items or between two blocks inside an item,
that turns the whole list into a loose list.
When turning markdown into HTML,
paragraphs in tight lists are not wrapped in `<p>` tags.

How indentation of lists works in markdown has historically been a mess,
especially with how they interact with indented code.
CommonMark made that a *lot* better,
but there remain (documented but complex) edge cases and some behavior
intuitive.
Due to this, `'tab'` works the best in most markdown parsers *and* in
CommonMark.
Currently the situation between markdown parsers is better,
so the default `'one'`,
which seems to be the most common style used by authors,
is okay.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify) uses `listItemIndent: 'one'`
by default.
`listItemIndent: 'mixed'` or `listItemIndent: 'tab'` is also supported.

## Options

Configuration (TypeScript type).

* `'mixed'`
  — prefer `'one'` for tight lists and `'tab'` for loose lists
* `'one'`
  — prefer the size of the bullet and a single space
* `'tab'`
  — prefer the size of the bullet and a single space to the next tab stop

###### Type

```ts
type Options = 'mixed' | 'one' | 'tab'
```