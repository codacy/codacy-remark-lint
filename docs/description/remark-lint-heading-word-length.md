This is a [remark-lint](https://github.com/remarkjs/remark-lint) rule to warn when headings have too many or too few
words. Headings are split into words by the regular expression `\s`.

This package is a spiritual fork of the archived [remark-lint-heading-length](https://github.com/zerok/remark-lint-heading-length)
package, which has a couple of flaws.






<br />

## Options

This rule supports [standard configuration](https://github.com/remarkjs/remark-lint#configure) that all remark lint rules accept
(such as `false` to turn it off or `[1, options]` to configure it).

Additionally, this plugin recognizes the following options:

#### `minimumWords`

Valid values: `false` | `number`\
Default: `1`

The minimum number of words required in a heading.

Set to `false` to prevent minimum word length checks.

#### `maximumWords`

Valid values: `false` | `number`\
Default: `10`

The maximum number of words allowed in a heading.

Set to `false` (or `Infinity`) to prevent maximum word length checks.