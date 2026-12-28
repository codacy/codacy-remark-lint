import extensions from 'markdown-extensions';
import { remark } from 'remark';
import type { PluggableList, Preset } from 'unified';

import { engine as unifiedEngine } from 'unified-engine';
import { VFile } from 'vfile';
import { VFileMessage } from 'vfile-message';
import { shippedPlugins } from './shipped-plugins';
import configFromCodacy, {
  Configuration,
  EmptyConfiguration
} from './codacy-configuration';

interface CodacyIssue {
  readonly file: string;
  readonly message: string;
  readonly patternId: string;
  readonly line: number;
}

interface FileError {
  readonly file: string;
  readonly message: string;
}

interface AnalysisFailure {
  readonly error: Error;
  readonly message: string;
}

export function isCodacyIssue(
  result: CodacyIssue | FileError
): result is CodacyIssue {
  return (result as CodacyIssue).patternId !== undefined;
}

// Plugins come only from the fixed list in shipped-plugins.ts. unified-engine
// would otherwise resolve names from the folder being analysed, which has no
// node_modules in Codacy's container. Names follow the engine's prefixes:
// 'lint' means remark-lint, 'preset-x' means remark-preset-x.
function loadPlugin(name: string): unknown {
  for (const candidate of [name, `remark-${name}`, `remark-preset-${name}`]) {
    const load = shippedPlugins.get(candidate);
    if (load) {
      const mod = load() as { readonly default?: unknown };
      return mod.default ?? mod;
    }
  }
  return undefined;
}

// The list-item-indent rule renamed two of its values. Configurations written
// for the old rule would otherwise fail, so they are translated.
const legacyListItemIndentValues: Readonly<Record<string, string>> = {
  space: 'one',
  'tab-size': 'tab'
};

function translateLegacyValue(name: string, value: unknown): unknown {
  const isListItemIndent = [
    'remark-lint-list-item-indent',
    'lint-list-item-indent'
  ].includes(name);
  return isListItemIndent && typeof value === 'string'
    ? (legacyListItemIndentValues[value] ?? value)
    : value;
}

// A name that cannot be loaded is kept as it was, so the engine reports it.
function resolveEntry(entry: unknown): unknown {
  if (typeof entry === 'string') {
    return loadPlugin(entry) ?? entry;
  }
  if (Array.isArray(entry) && typeof entry[0] === 'string') {
    const name = entry[0] as string;
    const loaded = loadPlugin(name);
    const options: ReadonlyArray<unknown> = (entry as ReadonlyArray<unknown>)
      .slice(1)
      .map((value, index) =>
        index === 0 ? translateLegacyValue(name, value) : value
      );
    return loaded === undefined ? entry : [loaded, ...options];
  }
  return entry;
}

// Parsers that every analysis needs: GFM syntax, and footnotes with inline
// notes as customers had them on the previous remark version.
const parserPlugins: ReadonlyArray<readonly [string, unknown?]> = [
  ['remark-gfm'],
  ['remark-footnotes', { inlineNotes: true }]
];

function entryName(entry: unknown): string | undefined {
  const name = Array.isArray(entry) ? entry[0] : entry;
  return typeof name === 'string' ? name : undefined;
}

// Plugins as a list of entries, whichever form the configuration uses. The
// object form (name to options) becomes [name, options] entries, as the engine
// reads it.
function pluginEntries(plugins: unknown): ReadonlyArray<unknown> {
  if (Array.isArray(plugins)) {
    return plugins as ReadonlyArray<unknown>;
  }
  if (plugins && typeof plugins === 'object') {
    return Object.entries(plugins as Readonly<Record<string, unknown>>);
  }
  return [];
}

// Adds the parsers a configuration does not already list, so a repository's
// own choice of footnote options still wins.
function withParsers(plugins: unknown): ReadonlyArray<unknown> {
  const entries = pluginEntries(plugins);
  const listed = entries.map(entryName);
  const missing = parserPlugins.filter(
    ([name]) =>
      !listed.includes(name) && !listed.includes(name.replace(/^remark-/, ''))
  );
  return [...missing, ...entries];
}

function resolvePlugins(plugins: unknown): PluggableList {
  if (Array.isArray(plugins)) {
    return (plugins as ReadonlyArray<unknown>).map(
      resolveEntry
    ) as PluggableList;
  }
  if (plugins && typeof plugins === 'object') {
    // rc files may also map plugin names to their options
    return Object.entries(plugins as Readonly<Record<string, unknown>>).map(
      ([name, value]) => [
        loadPlugin(name) ?? name,
        translateLegacyValue(name, value)
      ]
    ) as PluggableList;
  }
  return plugins as PluggableList;
}

// Applied by unified-engine to every rc file it loads, so the plugins in a
// repository's own .remarkrc resolve from the wrapper as well.
function resolveRcPlugins(config: unknown): Preset {
  if (config && typeof config === 'object' && 'plugins' in config) {
    return {
      ...config,
      plugins: resolvePlugins((config as { readonly plugins: unknown }).plugins)
    };
  }
  return config as Preset;
}

function fatalMessage(msg: VFileMessage): string {
  const cause: unknown = (msg as { readonly cause?: unknown }).cause;
  return cause instanceof Error ? cause.message : msg.reason;
}

export default function run(
  options: {
    readonly sourcePath?: string;
    readonly codacyConfigPath?: string;
    readonly getCodacyConfiguration?: (path: string) => Configuration;
  } = {}
): Promise<ReadonlyArray<CodacyIssue | FileError>> {
  const {
    sourcePath = '/src',
    codacyConfigPath = '/.codacyrc',
    getCodacyConfiguration = configFromCodacy
  } = options;

  const { files = [sourcePath], config } = codacyConfigPath
    ? getCodacyConfiguration(codacyConfigPath)
    : EmptyConfiguration;

  const defaultPlugins = resolvePlugins([
    'remark-preset-lint-recommended',
    ...parserPlugins,
    ['remark-lint-list-item-indent', false],
    ['remark-lint-ordered-list-marker-value', 'ordered']
  ]);

  const remarkLocalDefaults = {
    packageField: 'remarkConfig',
    pluginPrefix: 'remark',
    presetPrefix: 'remark-preset',
    rcName: '.remarkrc',
    configTransform: resolveRcPlugins
  };

  const configurationSource = config
    ? {
        defaultConfig: {
          ...config,
          plugins: resolvePlugins(
            withParsers(
              (config as { readonly plugins: ReadonlyArray<unknown> }).plugins
            )
          )
        }
      }
    : {
        ...remarkLocalDefaults,
        defaultConfig: {
          plugins: defaultPlugins
        }
      };
  return new Promise((resolve, reject) => {
    return unifiedEngine(
      {
        ...configurationSource,
        cwd: sourcePath,
        extensions,
        files: [...files],
        ignoreName: '.remarkignore',
        out: false,
        processor: remark(),
        quiet: true,
        reporter: (vFiles: ReadonlyArray<VFile>) => {
          resolve(getCodacyIssues(vFiles));
          return '';
        },
        silentlyIgnore: true
      },
      (
        error: Error | null | undefined,
        code: 0 | 1 | undefined,
        context: unknown
      ) => {
        const analysisFailure = callback(
          error ?? null,
          code,
          context as object | undefined
        );
        if (analysisFailure) {
          return reject(analysisFailure);
        }

        return;
      }
    );
  });
}

function callback(
  error: Error | null,
  code: number | undefined,
  context: object | undefined
): AnalysisFailure | undefined {
  if (error) {
    return onError(error, code, context);
  }

  return;
}

function onError(
  error: Error,
  code: number | undefined,
  context: object | undefined
): AnalysisFailure {
  return {
    error,
    message: `Error running processor\n${error.stack}\ncode: ${code}\ncontext: ${JSON.stringify(context)}`
  };
}

function getCodacyIssues(
  results: ReadonlyArray<VFile>
): ReadonlyArray<CodacyIssue | FileError> {
  const fileCodacyIssues = results.map((fileResults: VFile) => {
    const { path, messages } = fileResults;
    if (path === undefined) {
      throw Error('path must be defined');
    }
    return messages.map((message: VFileMessage) =>
      getCodacyIssue(path, message)
    );
  });

  return Array<CodacyIssue | FileError>().concat(...fileCodacyIssues);
}

function getCodacyIssue(
  path: string,
  msg: VFileMessage
): CodacyIssue | FileError {
  if (msg.fatal) {
    return { file: path, message: fatalMessage(msg) };
  } else {
    return {
      file: path,
      line: msg.line || 1,
      message: `${msg.ruleId ? `[${msg.ruleId}] ` : ''}${msg.reason}`,
      patternId: `${msg.source}-${msg.ruleId}`
    };
  }
}
