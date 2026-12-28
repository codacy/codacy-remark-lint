[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when every line in shell code is preceded by `$`s.

## Recommendation

Dollars make copy/pasting hard.
Either put dollars in front of some lines (commands) and don’t put them in
front of other lines (output),
or use different code blocks for commands and output.