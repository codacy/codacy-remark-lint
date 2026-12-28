**[`remark-lint`](https://github.com/remarkjs/remark-lint)** rule to warn when URLs are dead.

## Options

Configuration (TypeScript type).

###### Fields

* `deadOrAliveOptions` (`Options` from `dead-or-alive`, optional)
  — options passed to `dead-or-alive`;
  [`deadOrAliveOptions.findUrls`](https://github.com/wooorm/dead-or-alive#options) is always off
  as further URLs are not applicable
* `from` (`string`, optional, example: `'https://example.com/from'`)
  — check relative values relative to this URL;
  you can also define this by setting `origin` and `pathname` in
  `file.data.meta`
* `skipLocalhost` (`boolean`, default: `false`)
  — whether to ignore `localhost` links such as `http://localhost/*`,
  `http://127.0.0.1/*`;
  shortcut for a skip pattern of
  `/^(https?:\/\/)(localhost|127\.0\.0\.1)(:\d+)?/`
* `skipOffline` (`boolean`, default: `false`)
  — whether to let offline runs pass quietly
* `skipUrlPatterns` (`Array<RegExp | string>`, optional)
  — list of patterns for URLs that should be skipped;
  each URL will be tested against each pattern and will be ignored if
  `new RegExp(pattern).test(url) === true`