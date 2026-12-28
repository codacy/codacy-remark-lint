import extensions from 'markdown-extensions';
import { remark } from 'remark';
import type { PluggableList } from 'unified';

import { engine as unifiedEngine } from 'unified-engine';
import { VFile } from 'vfile';
import { VFileMessage } from 'vfile-message';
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

  // unified-engine resolves string names at runtime; the typings only model function plugins
  const defaultPlugins = [
    'remark-preset-lint-recommended',
    'remark-gfm',
    ['remark-lint-list-item-indent', false],
    ['remark-lint-ordered-list-marker-value', 'ordered']
  ] as unknown as PluggableList;

  const remarkLocalDefaults = {
    packageField: 'remarkConfig',
    pluginPrefix: 'remark',
    presetPrefix: 'remark-preset',
    rcName: '.remarkrc'
  };

  const configurationSource = config
    ? { defaultConfig: config }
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
    return { file: path, message: msg.reason };
  } else {
    return {
      file: path,
      line: msg.line || 1,
      message: `${msg.ruleId ? `[${msg.ruleId}] ` : ''}${msg.reason}`,
      patternId: `${msg.source}-${msg.ruleId}`
    };
  }
}
