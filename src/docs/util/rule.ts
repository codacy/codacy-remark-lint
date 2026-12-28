import fs from 'fs';
import path from 'path';
import trim from 'trim';

const optionsRegex = /Options: .*, default: `'?(.*?)'?`/;

// README formats that document the `options` default, tried in order:
// - the `options` entry of the API section (possibly wrapped over lines)
// - an "Options: ..., default: ..." line
const readmeOptionsDefaultRegexes: ReadonlyArray<RegExp> = [
  /`options`[\s\S]{0,200}?default: `'?([^`']*)'?`/,
  /Options: .*, default: `'?(.*?)'?`/
];

// Matches the body of a `@fileoverview` JSDoc block, up to its closing `*/`.
const fileoverviewRegex = /@fileoverview\s+([\s\S]*?)\*\//;

type DefaultValue = string | boolean | number | undefined;

export interface Rule {
  readonly description: string;
  readonly defaultValue?: DefaultValue;
  readonly title: string;
  readonly ruleId: string;
}

/* Get information for a rule at `filePath`. */
function ruleSync(filePath: string): Rule | undefined {
  const ruleId = path.basename(filePath);

  const [title, description] = getTitleAndDescription(filePath);

  const descriptionLines = description.split('\n');
  const optionsLine = descriptionLines.find((line) =>
    line.startsWith('Options')
  );

  return {
    defaultValue:
      findDefault(optionsLine) ??
      findSourceDefault(filePath) ??
      findReadmeOptionsDefault(filePath),
    description: trim(withReadmeSections(filePath, description)),
    ruleId,
    title
  };
}

// The JSDoc `@param` of the rule source is the code default, so it wins over README prose.
const sourceOptionsDefaultRegex =
  /\[options=(?:'([^']*)'|"([^"]*)"|([^\]\s]+))\]/;

function findSourceDefault(filePath: string): DefaultValue {
  const indexPath = path.join(filePath, 'index.js');
  return fs.existsSync(indexPath)
    ? findSourceOptionsDefault(fs.readFileSync(indexPath, 'utf-8'))
    : undefined;
}

function findSourceOptionsDefault(code: string): DefaultValue {
  const matches = code.match(sourceOptionsDefaultRegex);
  if (!matches) {
    return undefined;
  }
  return matches[1] ?? matches[2] ?? matches[3];
}

function findReadmeOptionsDefault(filePath: string): DefaultValue {
  const readmePath = path.join(filePath, 'README.md');
  if (!fs.existsSync(readmePath)) {
    return undefined;
  }

  const readme = fs.readFileSync(readmePath, 'utf-8');
  for (const regex of readmeOptionsDefaultRegexes) {
    const matches = readme.match(regex);
    if (matches && matches.length > 1) {
      return matches[1];
    }
  }

  return undefined;
}

function findDefault(optionsLine?: string): DefaultValue {
  const matches = optionsLine ? optionsLine.match(optionsRegex) : undefined;
  if (matches && matches.length > 1) {
    return matches[1];
  }

  return;
}

// Reads the `@fileoverview` text from the rule's source without parsing its
// JSDoc types, which newer rule packages write in forms JSDoc parsers reject.
function fileoverviewFrom(code: string): string | undefined {
  const match = code.match(fileoverviewRegex);
  if (!match) {
    return undefined;
  }

  const lines = match[1]
    .split('\n')
    .map((line) => line.replace(/^\s*\* ?/, ''));
  const tagIndex = lines.findIndex((line) => line.trim().startsWith('@'));
  const body = tagIndex === -1 ? lines : lines.slice(0, tagIndex);

  return body.join('\n').trim();
}

function getTitleAndDescription(filePath: string): readonly [string, string] {
  const indexPath = path.join(filePath, 'index.js');

  const code = fs.existsSync(indexPath)
    ? fs.readFileSync(indexPath, 'utf-8')
    : '';

  const fileoverview = fileoverviewFrom(code);

  if (fileoverview) {
    return [trim(fileoverview).split('\n')[0], fileoverview];
  }
  // otherwise fallback to readme and package.json
  const description =
    getDescriptionFromReadme(filePath) || path.basename(filePath);
  const title = getPackageJsonDescription(filePath) || path.basename(filePath);

  return [title, description];
}

// just used to deserialize package.json
interface PackageValues {
  readonly description: string;
}

function getPackageJsonDescription(filePath: string): string {
  const packageValue = fs.readFileSync(
    path.join(filePath, 'package.json'),
    'utf-8'
  );
  const parsedValue = JSON.parse(packageValue) as PackageValues;
  return parsedValue.description;
}

// Badges, HTML comments and separators are not description text. Inside a code
// block, though, comments mark valid and invalid examples, so those are kept.
function proseLines(lines: ReadonlyArray<string>): ReadonlyArray<string> {
  return lines.reduce<{
    readonly inFence: boolean;
    readonly kept: ReadonlyArray<string>;
  }>(
    (state, line) => {
      if (line.trimStart().startsWith('```')) {
        return { inFence: !state.inFence, kept: [...state.kept, line] };
      }
      return state.inFence || isProseLine(line)
        ? { inFence: state.inFence, kept: [...state.kept, line] }
        : state;
    },
    { inFence: false, kept: [] }
  ).kept;
}

// Badges, HTML comments, separators and table-of-contents entries (lists of
// links to sections of the README) are not description text.
function isProseLine(line: string): boolean {
  return !(
    line.startsWith('[!') ||
    line.startsWith('[![') ||
    line.startsWith('<!--') ||
    line.trim() === '---' ||
    /^\s*[-*] \[[^\]]*\]\(#[^)]*\)\s*$/.test(line)
  );
}

function getDescriptionFromReadme(filePath: string): string {
  const readmePath = path.join(filePath, 'README.md');
  if (fs.existsSync(readmePath)) {
    const lines = fs.readFileSync(readmePath, 'utf-8').split('\n');
    // Skip everything up to the title (newer READMEs open with an HTML comment).
    const titleIndex = lines.findIndex((line) => line.startsWith('# '));
    const afterTitle = lines.slice(titleIndex + 1);
    const sectionEnd = afterTitle.findIndex((line) => line.startsWith('## '));
    const section =
      sectionEnd === -1 ? afterTitle : afterTitle.slice(0, sectionEnd);

    return proseLines(section).join('\n').trim();
  }

  return getPackageJsonDescription(filePath);
}

// Sections of the README that explain a rule beyond its one-line summary.
const readmeDetailSections: ReadonlyArray<string> = ['Recommendation', 'Fix'];

// Adds the README's detail sections, skipping any the description already has.
function withReadmeSections(filePath: string, description: string): string {
  const readmePath = path.join(filePath, 'README.md');
  if (!fs.existsSync(readmePath)) {
    return description;
  }

  const readme = fs.readFileSync(readmePath, 'utf-8');
  const links = referenceLinks(readme);
  const prepare = (text: string): string =>
    stripAnchorLinks(resolveReferenceLinks(text, links));
  const optionTexts = readmeOptionSections
    .filter((heading) => !description.includes(`## ${heading}`))
    .map((heading) => readmeSubsection(readme, heading))
    .filter(isText);
  // Types the option types refer to, such as `Marker` in `type Options = Marker`,
  // are documented in their own subsections, so they come too.
  const typeNames = optionTexts
    .flatMap((text) => text.match(/\b[A-Z][A-Za-z]+\b/g) ?? [])
    .filter(
      (name, index, names) =>
        names.indexOf(name) === index &&
        !readmeOptionSections.includes(name) &&
        !description.includes(`## ${name}`)
    );
  const typeTexts = typeNames
    .map((name) => readmeSubsection(readme, name))
    .filter(isText);
  const sections = [
    ...readmeDetailSections
      .filter((heading) => !description.includes(`## ${heading}`))
      .map((heading) => readmeSection(readme, heading)),
    ...optionTexts,
    ...typeTexts
  ]
    .filter(isText)
    .map(prepare);

  return [prepare(description), ...sections]
    .filter((part) => part.length > 0)
    .join('\n\n');
}

function isText(section: string | undefined): section is string {
  return section !== undefined;
}

function readmeSection(readme: string, heading: string): string | undefined {
  const lines = readme.split('\n');
  const start = lines.findIndex((line) => line === `## ${heading}`);
  if (start === -1) {
    return undefined;
  }

  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  const body = end === -1 ? rest : rest.slice(0, end);

  return [`## ${heading}`, ...body].join('\n').trim();
}

// `### Options` and `### Style` under the README's API section hold the option
// values (as TypeScript types), which configurable rules need in their docs.
const readmeOptionSections: ReadonlyArray<string> = ['Options', 'Style'];

function readmeSubsection(readme: string, heading: string): string | undefined {
  const lines = readme.split('\n');
  const start = lines.findIndex(
    (line) => line.replace(/`/g, '').trim() === `### ${heading}`
  );
  if (start === -1) {
    return undefined;
  }

  const rest = lines.slice(start + 1);
  const end = rest.findIndex(
    (line) => line.startsWith('## ') || line.startsWith('### ')
  );
  const body = end === -1 ? rest : rest.slice(0, end);

  return [`## ${heading}`, ...body].join('\n').trim();
}

// Link definitions such as `[name]: https://…`, usually at the end of a README.
// The URL may sit on the line after the label.
function referenceLinks(readme: string): ReadonlyMap<string, string> {
  const definitions = [
    ...readme.matchAll(/^\[([^\]]+)\]:[ \t]*\n?[ \t]*(\S+)/gm)
  ].map((match): readonly [string, string] => [
    match[1].toLowerCase(),
    match[2]
  ]);
  return new Map(definitions);
}

// Applies a change to the text outside fenced code blocks, which are examples
// and must stay as written. Odd parts of the split are the fenced blocks.
function outsideFences(
  text: string,
  change: (prose: string) => string
): string {
  return text
    .split(/(^```[^\n]*\n[\s\S]*?^```[ \t]*$)/m)
    .map((part, index) => (index % 2 === 1 ? part : change(part)))
    .join('');
}

// Code spans are matched first, so `[Text][text]` inside backticks is left as
// written. A link's text may itself hold code spans, so it is matched whole.
const linkText = '((?:`[^`\\n]*`|[^\\]`\\n])+)';

// `[text][label]` (and `[text][]`) become `[text](url)` when the README defines
// the label, and plain `text` when it does not, since the reader has no README.
function resolveReferenceLinks(
  text: string,
  links: ReadonlyMap<string, string>
): string {
  const pattern = new RegExp(
    `(\`[^\`\\n]+\`)|\\[${linkText}\\]\\[([^\\]]*)\\]`,
    'g'
  );
  return outsideFences(text, (prose) =>
    prose.replace(
      pattern,
      (match, code: string | undefined, label: string, key: string) => {
        if (code !== undefined) {
          return match;
        }
        const url = links.get((key || label).toLowerCase());
        return url ? `[${label}](${url})` : label;
      }
    )
  );
}

// In-page links such as `[Usage](#usage)` point at sections the description
// does not keep, so only their text is kept.
function stripAnchorLinks(text: string): string {
  const pattern = new RegExp(
    `(\`[^\`\\n]+\`)|\\[${linkText}\\]\\(#[^)]*\\)`,
    'g'
  );
  return outsideFences(text, (prose) =>
    prose.replace(pattern, (match, code: string | undefined, label: string) =>
      code !== undefined ? match : label
    )
  );
}

export default ruleSync;
