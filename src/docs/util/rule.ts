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
    description: trim(description),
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

// Badges, HTML comments and separators are not description text.
function isProseLine(line: string): boolean {
  return !(
    line.startsWith('[!') ||
    line.startsWith('[![') ||
    line.startsWith('<!--') ||
    line.trim() === '---'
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

    return section.filter(isProseLine).join('\n').trim();
  }

  return getPackageJsonDescription(filePath);
}

export default ruleSync;
