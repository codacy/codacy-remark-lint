// ESM-only packages expose their exports under `default`; CommonJS ones do not
const req = (name) => {
  const mod = require(name);
  return mod.default ?? mod;
};

const fs = req("fs");
const path = req("path");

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
  plugins: req("remark-preset-lint-markdown-style-guide").plugins.filter(
    function(elem) {
      return elem != req("remark-lint-no-duplicate-headings");
    }
  )
};

exports.plugins = [
  req("remark-preset-lint-consistent"),
  req("remark-preset-lint-recommended"),
  remarkPresetLintMarkdownStyleGuide,
  req("remark-gfm"),
  req("remark-lint-heading-whitespace"),
  [req("remark-lint-maximum-line-length"), 120],
  [req("remark-lint-maximum-heading-length"), 120],
  [req("remark-lint-list-item-indent"), "tab"],
  [req("remark-lint-list-item-spacing"), false],
  [req("remark-lint-strong-marker"), "*"],
  [req("remark-lint-emphasis-marker"), "_"],
  [req("remark-lint-unordered-list-marker-style"), "-"],
  [req("remark-lint-ordered-list-marker-style"), "."],
  [req("remark-lint-ordered-list-marker-value"), "ordered"],
  [
    req("remark-lint-write-good"),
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
  req("remark-validate-links"),
  req("remark-frontmatter"),
  [
    req("remark-retext"),
    req("unified").unified().use({
      plugins: [
        req("retext-english"),
        req("retext-syntax-urls"),
        [
          req("retext-spell"),
          {
            ignoreLiteral: true,
            dictionary: req("dictionary-en"),
            ...personalDictionary
          }
        ],
        [
          req("retext-sentence-spacing"),
          {
            preferred: 1
          }
        ],
        req("retext-repeated-words"),
        req("retext-indefinite-article"),
        req("retext-redundant-acronyms"),
        [
          req("retext-contractions"),
          {
            straight: true,
            allowLiteral: true
          }
        ],
        req("retext-diacritics"),
        [
          req("retext-quotes"),
          {
            preferred: "straight"
          }
        ],
        req("retext-equality"),
        req("retext-passive"),
        req("retext-profanities"),
        [
          req("retext-readability"),
          {
            age: 20
          }
        ]
      ]
    })
  ]
];
