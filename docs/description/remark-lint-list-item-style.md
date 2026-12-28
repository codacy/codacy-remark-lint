This is a [remark-lint](https://github.com/remarkjs/remark-lint) rule to warn when list items violate a given
capitalization or punctuation style. Also comes with full unicode support.

This rule picks up where the abandoned [remark-lint-list-item-punctuation](https://github.com/wemake-services/remark-lint-list-item-punctuation/tree/master)
package left off.






<br />

## Options

> All "RegExp" values below are assumed to be _strings_, and will be transformed
> into regular expression objects via the following expression:
> [`RegExp(value, 'gu')`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp#literal_notation_and_constructor).

This plugin recognizes the following options:

#### `checkPunctuation`

Valid values: `false` | `RegExp[]`\
Default: `["(\\.|\\?|;|,|!|\\p{Emoji}\uFE0F|\\p{Emoji_Presentation})"]`

Checks that the final character of each [stringified](https://github.com/syntax-tree/mdast-util-to-string) list item matches at
least one of the given values, including emojis.

To match all unicode punctuation characters, you could provide `["\p{P}"]`
instead of the default, but this will match characters like `)` and `]`.

Alternatively, to prevent punctuation, you could provide `["\P{P}"]`.

Lines that consist solely of an image are ignored.

#### `checkFirstWord`

Valid values: `false` | `"capitalize"` | `"lowercase"`\
Default: `"capitalize"`

Checks that the first word of each [stringified](https://github.com/syntax-tree/mdast-util-to-string) list item paragraph begins
with a non-lowercase character (`"capitalize"`) or a non-uppercase character
(`"lowercase"`).

List items beginning with a link, image, checkbox, or inline code block are
ignored.

#### `ignoredFirstWords`

Valid values: `RegExp[]`\
Default: `[]`

Words that would normally be checked with respect to the `checkFirstWord` option
will be ignored if they match at least one of the given values. Use this option
to prevent false positives (e.g. "iOS", "eBay").

List items beginning with a link, image, checkbox, or inline code block are
already ignored and do not need to be specified here.

#### `checkListSpread`

Valid values: `"first"` | `"final"` | `"first-and-final"` | `"each"`\
Default: `"each"`

Determines how `checkPunctuation` is applied to list items with [spread
children][6]. Has no effect when `checkPunctuation` is `false`.