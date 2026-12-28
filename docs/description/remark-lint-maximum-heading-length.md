[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when headings are too long.

## Recommendation

While this rule is sometimes annoying,
reasonable size headings do help SEO purposes (bots prefer reasonable
headings),
visual users (headings are typically displayed quite large),
and users of screen readers (who use “jump to heading” features that read
every heading out loud to navigate within a page).

To better represent how long headings “look”,
you can pass a `stringLength` function.

## Options

Configuration (TypeScript type).

###### Properties

* `size` (`number`, default: `60`)
  — preferred max size
* `stringLength` (`(value: string) => number`, optional)
  — function to detect text size