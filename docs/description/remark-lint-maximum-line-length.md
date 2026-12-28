[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when lines are too long.

## Recommendation

Whether to wrap prose or not is a stylistic choice.

To better represent how long lines “look”,
you can pass a `stringLength` function.

## Options

Configuration (TypeScript type).

###### Properties

* `size` (`number`, default: `60`)
  — preferred max size
* `stringLength` (`(value: string) => number`, optional)
  — function to detect text size