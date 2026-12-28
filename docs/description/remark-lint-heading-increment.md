[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when heading ranks increment with more than
1 at a time.

## Recommendation

While markdown is not only used for HTML,
HTML accessibility guidelines state that headings should increment by one at
a time.
As in,
say the previous heading had a rank of 2 (so `<h2>`),
then the following heading that is to be considered “inside” it should have
a rank of 3 (`<h3>`).
Due to this,
when HTML output is a goal of the document,
it’s recommended that this rule is turned on.