[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when undefined definitions are referenced.

## Recommendation

Shortcut references use an implicit syntax that could also occur as plain
text.
To illustrate,
it is reasonable to expect an author adding `[…]` to abbreviate some text
somewhere in a document:

```markdown
> Some […] quote.
```

This isn’t a problem,
but it might become one when an author later adds a definition:

```markdown
Some new text […][].

[…]: #read-more
```

The second author might expect only their newly added text to form a link,
but their changes also result in a link for the text by the first author.

## Options

Configuration (TypeScript type).

###### Fields

* `allow` (`Array<RegExp | string>`, optional)
  — list of values to allow between `[` and `]`
* `allowShortcutLink` (`boolean`, default: `false`)
  — allow shortcut references, which are just brackets such as `[text]`