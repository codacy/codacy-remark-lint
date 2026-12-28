// Generated from the remark and retext packages installed with this wrapper
// (node_modules/remark-* and node_modules/retext-*, keeping those that load).
// Each entry is a literal require, so a repository can only select plugins
// that ship with this wrapper. Regenerate this list when dependencies change;
// shipped-plugins.spec.ts fails when it is out of date.
// Presets pull in plugins that are not direct dependencies, so they are required here on purpose.
// tslint:disable:no-require-imports no-var-requires no-unsafe-any no-implicit-dependencies
export const shippedPlugins: ReadonlyMap<string, () => unknown> = new Map<
  string,
  () => unknown
>([
  ['remark-footnotes', () => require('remark-footnotes')],
  ['remark-frontmatter', () => require('remark-frontmatter')],
  ['remark-gfm', () => require('remark-gfm')],
  ['remark-lint', () => require('remark-lint')],
  [
    'remark-lint-alphabetize-lists',
    () => require('remark-lint-alphabetize-lists')
  ],
  [
    'remark-lint-appropriate-heading',
    () => require('remark-lint-appropriate-heading')
  ],
  ['remark-lint-are-links-valid', () => require('remark-lint-are-links-valid')],
  [
    'remark-lint-blank-lines-1-0-2',
    () => require('remark-lint-blank-lines-1-0-2')
  ],
  [
    'remark-lint-blockquote-indentation',
    () => require('remark-lint-blockquote-indentation')
  ],
  ['remark-lint-books-links', () => require('remark-lint-books-links')],
  ['remark-lint-check-toc', () => require('remark-lint-check-toc')],
  [
    'remark-lint-checkbox-character-style',
    () => require('remark-lint-checkbox-character-style')
  ],
  [
    'remark-lint-checkbox-content-indent',
    () => require('remark-lint-checkbox-content-indent')
  ],
  [
    'remark-lint-code-block-split-list',
    () => require('remark-lint-code-block-split-list')
  ],
  [
    'remark-lint-code-block-style',
    () => require('remark-lint-code-block-style')
  ],
  [
    'remark-lint-correct-media-syntax',
    () => require('remark-lint-correct-media-syntax')
  ],
  ['remark-lint-definition-case', () => require('remark-lint-definition-case')],
  [
    'remark-lint-definition-spacing',
    () => require('remark-lint-definition-spacing')
  ],
  ['remark-lint-emoji-limit', () => require('remark-lint-emoji-limit')],
  ['remark-lint-emphasis-marker', () => require('remark-lint-emphasis-marker')],
  [
    'remark-lint-fenced-code-flag',
    () => require('remark-lint-fenced-code-flag')
  ],
  [
    'remark-lint-fenced-code-flag-case',
    () => require('remark-lint-fenced-code-flag-case')
  ],
  [
    'remark-lint-fenced-code-marker',
    () => require('remark-lint-fenced-code-marker')
  ],
  ['remark-lint-file-extension', () => require('remark-lint-file-extension')],
  [
    'remark-lint-final-definition',
    () => require('remark-lint-final-definition')
  ],
  ['remark-lint-final-newline', () => require('remark-lint-final-newline')],
  [
    'remark-lint-first-heading-level',
    () => require('remark-lint-first-heading-level')
  ],
  [
    'remark-lint-frontmatter-schema',
    () => require('remark-lint-frontmatter-schema')
  ],
  [
    'remark-lint-hard-break-spaces',
    () => require('remark-lint-hard-break-spaces')
  ],
  [
    'remark-lint-heading-capitalization',
    () => require('remark-lint-heading-capitalization')
  ],
  [
    'remark-lint-heading-increment',
    () => require('remark-lint-heading-increment')
  ],
  ['remark-lint-heading-length', () => require('remark-lint-heading-length')],
  ['remark-lint-heading-style', () => require('remark-lint-heading-style')],
  [
    'remark-lint-heading-whitespace',
    () => require('remark-lint-heading-whitespace')
  ],
  [
    'remark-lint-heading-word-length',
    () => require('remark-lint-heading-word-length')
  ],
  ['remark-lint-linebreak-style', () => require('remark-lint-linebreak-style')],
  [
    'remark-lint-link-title-style',
    () => require('remark-lint-link-title-style')
  ],
  [
    'remark-lint-list-item-bullet-indent',
    () => require('remark-lint-list-item-bullet-indent')
  ],
  [
    'remark-lint-list-item-content-indent',
    () => require('remark-lint-list-item-content-indent')
  ],
  [
    'remark-lint-list-item-indent',
    () => require('remark-lint-list-item-indent')
  ],
  [
    'remark-lint-list-item-spacing',
    () => require('remark-lint-list-item-spacing')
  ],
  ['remark-lint-list-item-style', () => require('remark-lint-list-item-style')],
  [
    'remark-lint-match-punctuation',
    () => require('remark-lint-match-punctuation')
  ],
  [
    'remark-lint-maximum-heading-length',
    () => require('remark-lint-maximum-heading-length')
  ],
  [
    'remark-lint-maximum-line-length',
    () => require('remark-lint-maximum-line-length')
  ],
  ['remark-lint-mdash-style', () => require('remark-lint-mdash-style')],
  [
    'remark-lint-mdx-jsx-attribute-sort',
    () => require('remark-lint-mdx-jsx-attribute-sort')
  ],
  [
    'remark-lint-mdx-jsx-no-void-children',
    () => require('remark-lint-mdx-jsx-no-void-children')
  ],
  [
    'remark-lint-mdx-jsx-self-close',
    () => require('remark-lint-mdx-jsx-self-close')
  ],
  [
    'remark-lint-mdx-jsx-shorthand-attribute',
    () => require('remark-lint-mdx-jsx-shorthand-attribute')
  ],
  [
    'remark-lint-mdx-jsx-unique-attribute-name',
    () => require('remark-lint-mdx-jsx-unique-attribute-name')
  ],
  [
    'remark-lint-no-blockquote-without-marker',
    () => require('remark-lint-no-blockquote-without-marker')
  ],
  [
    'remark-lint-no-chinese-punctuation-in-number',
    () => require('remark-lint-no-chinese-punctuation-in-number')
  ],
  [
    'remark-lint-no-consecutive-blank-lines',
    () => require('remark-lint-no-consecutive-blank-lines')
  ],
  ['remark-lint-no-dead-urls', () => require('remark-lint-no-dead-urls')],
  [
    'remark-lint-no-duplicate-defined-urls',
    () => require('remark-lint-no-duplicate-defined-urls')
  ],
  [
    'remark-lint-no-duplicate-definitions',
    () => require('remark-lint-no-duplicate-definitions')
  ],
  [
    'remark-lint-no-duplicate-headings',
    () => require('remark-lint-no-duplicate-headings')
  ],
  [
    'remark-lint-no-duplicate-headings-in-section',
    () => require('remark-lint-no-duplicate-headings-in-section')
  ],
  [
    'remark-lint-no-emphasis-as-heading',
    () => require('remark-lint-no-emphasis-as-heading')
  ],
  [
    'remark-lint-no-empty-sections',
    () => require('remark-lint-no-empty-sections')
  ],
  ['remark-lint-no-empty-url', () => require('remark-lint-no-empty-url')],
  [
    'remark-lint-no-file-name-articles',
    () => require('remark-lint-no-file-name-articles')
  ],
  [
    'remark-lint-no-file-name-consecutive-dashes',
    () => require('remark-lint-no-file-name-consecutive-dashes')
  ],
  [
    'remark-lint-no-file-name-irregular-characters',
    () => require('remark-lint-no-file-name-irregular-characters')
  ],
  [
    'remark-lint-no-file-name-mixed-case',
    () => require('remark-lint-no-file-name-mixed-case')
  ],
  [
    'remark-lint-no-file-name-outer-dashes',
    () => require('remark-lint-no-file-name-outer-dashes')
  ],
  [
    'remark-lint-no-heading-content-indent',
    () => require('remark-lint-no-heading-content-indent')
  ],
  [
    'remark-lint-no-heading-indent',
    () => require('remark-lint-no-heading-indent')
  ],
  [
    'remark-lint-no-heading-like-paragraph',
    () => require('remark-lint-no-heading-like-paragraph')
  ],
  [
    'remark-lint-no-heading-punctuation',
    () => require('remark-lint-no-heading-punctuation')
  ],
  [
    'remark-lint-no-hidden-table-cell',
    () => require('remark-lint-no-hidden-table-cell')
  ],
  ['remark-lint-no-html', () => require('remark-lint-no-html')],
  ['remark-lint-no-literal-urls', () => require('remark-lint-no-literal-urls')],
  ['remark-lint-no-long-code', () => require('remark-lint-no-long-code')],
  [
    'remark-lint-no-missing-blank-lines',
    () => require('remark-lint-no-missing-blank-lines')
  ],
  [
    'remark-lint-no-multiple-toplevel-headings',
    () => require('remark-lint-no-multiple-toplevel-headings')
  ],
  [
    'remark-lint-no-paragraph-content-indent',
    () => require('remark-lint-no-paragraph-content-indent')
  ],
  [
    'remark-lint-no-reference-like-url',
    () => require('remark-lint-no-reference-like-url')
  ],
  [
    'remark-lint-no-repeat-punctuation',
    () => require('remark-lint-no-repeat-punctuation')
  ],
  [
    'remark-lint-no-shell-dollars',
    () => require('remark-lint-no-shell-dollars')
  ],
  [
    'remark-lint-no-shortcut-reference-image',
    () => require('remark-lint-no-shortcut-reference-image')
  ],
  [
    'remark-lint-no-shortcut-reference-link',
    () => require('remark-lint-no-shortcut-reference-link')
  ],
  [
    'remark-lint-no-table-indentation',
    () => require('remark-lint-no-table-indentation')
  ],
  ['remark-lint-no-tabs', () => require('remark-lint-no-tabs')],
  [
    'remark-lint-no-undefined-references',
    () => require('remark-lint-no-undefined-references')
  ],
  [
    'remark-lint-no-unneeded-full-reference-image',
    () => require('remark-lint-no-unneeded-full-reference-image')
  ],
  [
    'remark-lint-no-unneeded-full-reference-link',
    () => require('remark-lint-no-unneeded-full-reference-link')
  ],
  [
    'remark-lint-no-unused-definitions',
    () => require('remark-lint-no-unused-definitions')
  ],
  [
    'remark-lint-no-url-trailing-slash',
    () => require('remark-lint-no-url-trailing-slash')
  ],
  [
    'remark-lint-ordered-list-marker-style',
    () => require('remark-lint-ordered-list-marker-style')
  ],
  [
    'remark-lint-ordered-list-marker-value',
    () => require('remark-lint-ordered-list-marker-value')
  ],
  ['remark-lint-rule-style', () => require('remark-lint-rule-style')],
  [
    'remark-lint-spaces-around-number',
    () => require('remark-lint-spaces-around-number')
  ],
  [
    'remark-lint-spaces-around-word',
    () => require('remark-lint-spaces-around-word')
  ],
  ['remark-lint-strong-marker', () => require('remark-lint-strong-marker')],
  [
    'remark-lint-table-cell-padding',
    () => require('remark-lint-table-cell-padding')
  ],
  [
    'remark-lint-table-pipe-alignment',
    () => require('remark-lint-table-pipe-alignment')
  ],
  ['remark-lint-table-pipes', () => require('remark-lint-table-pipes')],
  [
    'remark-lint-unordered-list-marker-style',
    () => require('remark-lint-unordered-list-marker-style')
  ],
  ['remark-lint-write-good', () => require('remark-lint-write-good')],
  ['remark-message-control', () => require('remark-message-control')],
  ['remark-parse', () => require('remark-parse')],
  [
    'remark-preset-lint-consistent',
    () => require('remark-preset-lint-consistent')
  ],
  [
    'remark-preset-lint-markdown-style-guide',
    () => require('remark-preset-lint-markdown-style-guide')
  ],
  [
    'remark-preset-lint-recommended',
    () => require('remark-preset-lint-recommended')
  ],
  ['remark-retext', () => require('remark-retext')],
  ['remark-stringify', () => require('remark-stringify')],
  ['remark-validate-links', () => require('remark-validate-links')],
  ['retext-contractions', () => require('retext-contractions')],
  ['retext-diacritics', () => require('retext-diacritics')],
  ['retext-english', () => require('retext-english')],
  ['retext-equality', () => require('retext-equality')],
  ['retext-indefinite-article', () => require('retext-indefinite-article')],
  ['retext-latin', () => require('retext-latin')],
  ['retext-overuse', () => require('retext-overuse')],
  ['retext-passive', () => require('retext-passive')],
  ['retext-profanities', () => require('retext-profanities')],
  ['retext-quotes', () => require('retext-quotes')],
  ['retext-readability', () => require('retext-readability')],
  ['retext-redundant-acronyms', () => require('retext-redundant-acronyms')],
  ['retext-repeated-words', () => require('retext-repeated-words')],
  ['retext-sentence-spacing', () => require('retext-sentence-spacing')],
  ['retext-spell', () => require('retext-spell')],
  ['retext-stringify', () => require('retext-stringify')],
  ['retext-syntax-urls', () => require('retext-syntax-urls')],
  ['retext-usage', () => require('retext-usage')]
]);
