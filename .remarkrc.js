// ESM-only packages expose their exports under `default`; CommonJS ones do not
const unwrap = (mod) => mod.default ?? mod;

const fs = unwrap(require("fs"));
const path = unwrap(require("path"));

exports.settings = {
  commonmark: true,
  emphasis: "_",
  strong: "*",
  bullet: "-",
  listItemIndent: "tab",
  incrementListMarker: true
};

const personalDictionaryPath = path.join(__dirname, ".dictionary");
const personalDictionary = fs.existsSync(personalDictionaryPath)
  ? {
      personal: fs.readFileSync(personalDictionaryPath, "utf8")
    }
  : {};

const remarkPresetLintMarkdownStyleGuide = {
  plugins: unwrap(require("remark-preset-lint-markdown-style-guide")).plugins.filter(
    function(elem) {
      return elem != unwrap(require("remark-lint-no-duplicate-headings"));
    }
  )
};

exports.plugins = [
  unwrap(require("remark-preset-lint-consistent")),
  unwrap(require("remark-preset-lint-recommended")),
  remarkPresetLintMarkdownStyleGuide,
  unwrap(require("remark-gfm")),
  [unwrap(require("remark-footnotes")), { inlineNotes: true }],
  unwrap(require("remark-lint-heading-whitespace")),
  [unwrap(require("remark-lint-maximum-line-length")), 120],
  [unwrap(require("remark-lint-maximum-heading-length")), 120],
  [unwrap(require("remark-lint-list-item-indent")), "tab"],
  [unwrap(require("remark-lint-list-item-spacing")), false],
  [unwrap(require("remark-lint-strong-marker")), "*"],
  [unwrap(require("remark-lint-emphasis-marker")), "_"],
  [unwrap(require("remark-lint-unordered-list-marker-style")), "-"],
  [unwrap(require("remark-lint-ordered-list-marker-style")), "."],
  [unwrap(require("remark-lint-ordered-list-marker-value")), "ordered"],
  [
    unwrap(require("remark-lint-write-good")),
    [
      "warn",
      {
        passive: false,
        illusion: true,
        so: true,
        thereIs: true,
        weasel: true,
        adverb: true,
        tooWordy: true,
        cliches: true,
        eprime: false
      }
    ]
  ],
  unwrap(require("remark-validate-links")),
  unwrap(require("remark-frontmatter")),
  [
    unwrap(require("remark-retext")),
    unwrap(require("unified")).unified().use({
      plugins: [
        unwrap(require("retext-english")),
        unwrap(require("retext-syntax-urls")),
        [
          unwrap(require("retext-spell")),
          {
            ignoreLiteral: true,
            dictionary: unwrap(require("dictionary-en")),
            ...personalDictionary
          }
        ],
        [
          unwrap(require("retext-sentence-spacing")),
          {
            preferred: 1
          }
        ],
        unwrap(require("retext-repeated-words")),
        unwrap(require("retext-indefinite-article")),
        unwrap(require("retext-redundant-acronyms")),
        [
          unwrap(require("retext-contractions")),
          {
            straight: true,
            allowLiteral: true
          }
        ],
        unwrap(require("retext-diacritics")),
        [
          unwrap(require("retext-quotes")),
          {
            preferred: "straight"
          }
        ],
        unwrap(require("retext-equality")),
        unwrap(require("retext-passive")),
        unwrap(require("retext-profanities")),
        [
          unwrap(require("retext-readability")),
          {
            age: 20
          }
        ]
      ]
    })
  ]
];
