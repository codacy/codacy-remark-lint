[`remark-lint`](https://github.com/remarkjs/remark-lint) rule to warn when URLs are also defined identifiers.

## Recommendation

While full URLs for definition identifiers are okay
(`[https://example.com]: https://example.com`),
and what looks like an identifier could be an actual URL (`[text](alpha)`),
the more common case is that,
assuming a definition `[alpha]: https://example.com`,
then a link `[text](alpha)` should instead have been `[text][alpha]`.