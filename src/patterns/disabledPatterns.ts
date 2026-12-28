// Patterns that must not run in Codacy analysis.
const disabledPatterns: ReadonlyArray<string> = ['remark-lint-no-dead-urls'];

export function isPatternDisabled(patternId: string): boolean {
  return (
    disabledPatterns.includes(patternId) ||
    disabledPatterns.find((x) => patternId.startsWith(x)) !== undefined
  );
}
