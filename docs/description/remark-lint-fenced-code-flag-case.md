This is a [remark-lint](https://github.com/remarkjs/remark-lint) rule to warn when fenced code blocks have
inconsistent or improperly cased language flags. Also comes with full unicode
support.

This check is useful when using [a tool like prettier that formats fenced code
blocks][2], since such tools do not consistently recognize uppercase or
mixed-case code flags. That is: code fenced with the flag `typescript` or
`markdown` will be formatted while code fenced with the flag `TypeScript` or
`MARKDOWN` may be _silently ignored_, even as syntax highlighting still works,
which results in a false sense of correctness.






<br />

## Options

This rule supports [standard configuration](https://github.com/remarkjs/remark-lint#configure) that all remark lint rules accept
(such as `false` to turn it off or `[1, options]` to configure it).

Additionally, this plugin recognizes the following options:

#### `case`

Valid values: `"lower"` | `"upper"` | `"capitalize"`\
Default: `"lower"`

All code fence flags must be of the specified case. Code fences without flags
are ignored.