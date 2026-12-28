[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when language flags of fenced code
are not used or used incorrectly.

## Recommendation

While omitting language flags is fine to signal that code is plain text,
it *could* point to a mistake.
It’s recommended to instead use a certain flag for plain text (such as
`txt`) and to turn this rule on.
If possible,
stick with what is supported by GitHub.

## Options

Configuration (TypeScript type).

###### Fields

* `allowEmpty` (`boolean`, default: `false`)
  — allow language flags to be omitted
* `flags` (`Array<string>`, optional)
  — flags to allow,
  other flags will result in a warning