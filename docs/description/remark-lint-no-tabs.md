[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when tabs are used.

## Recommendation

Regardless of the debate in other languages of whether to use tabs versus
spaces,
when it comes to markdown,
tabs do not work as expected.
Largely around things such as block quotes, lists, and indented code.

Take for example block quotes: `>\ta` gives a paragraph with the text `a`
in a blockquote,
so one might expect that `>\t\ta` results in indented code with the text `a`
in a block quote.

```markdown
>\ta

>\t\ta
```

Yields:

```html
<blockquote>
<p>a</p>
</blockquote>
<blockquote>
<pre><code>  a
</code></pre>
</blockquote>
```

Because markdown uses a hardcoded tab size of 4,
the first tab could be represented as 3 spaces (because there’s a `>`
before).
One of those “spaces” is taken because block quotes allow the `>` to be
followed by one space,
leaving 2 spaces.
The next tab can be represented as 4 spaces,
so together we have 6 spaces.
The indented code uses 4 spaces, so there are two spaces left, which are
shown in the indented code.

## Fix

[`remark-stringify`](https://github.com/remarkjs/remark/tree/main/packages/remark-stringify)
uses spaces exclusively for indentation.