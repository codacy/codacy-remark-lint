[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when lists violate a given style.

## Recommendation

First some background.
Regardless of ordered and unordered,
there are two kinds of lists in markdown,
tight and loose.
Lists are tight by default but if there is a blank line between two list
items or between two blocks inside an item,
that turns the whole list into a loose list.
When turning markdown into HTML,
paragraphs in tight lists are not wrapped in `<p>` tags.

This rule defaults to the [`markdown-style-guide`](https://cirosantilli.com/markdown-style-guide/)
preference for which lists should be loose or not:
loose when at least one item spans more than one line and tight otherwise.
With `{checkBlanks: true}`,
this rule follows whether a list is loose or not according to Commonmark,
and when one item is loose,
all items must be loose.

## Options

Configuration (TypeScript type).

###### Fields

* `checkBlanks` (`boolean`, default: `false`)
  — expect blank lines between items based on whether an item has blank
  lines *in* them;
  the default is to expect blank lines based on whether items span multiple
  lines