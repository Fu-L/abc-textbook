import { parseFrontmatter } from '@astrojs/markdown-remark';
import { z } from 'zod';
import {
  ProblemAuthoringUnitSchema,
  ExplanationTextSchema,
  type ProblemAuthoringUnit,
} from '../domain/schema-parts/authoring-unit.js';

export const ProblemAuthoringDetailsSchema = z
  .object({
    summary: ExplanationTextSchema.optional(),
    time: ExplanationTextSchema,
    space: ExplanationTextSchema,
    correctness: ExplanationTextSchema,
    // A complete explanation is authored explicitly; inventory prose is only an outline.
    reasoning: ExplanationTextSchema,
    // A chosen algorithm can require less than the taxonomy's related techniques.
    additionalPrerequisiteUnitIds: z.array(z.string().min(1)).optional(),
    example: z
      .object({
        input: z.string().min(1),
        procedure: z.array(z.string().min(1)).min(1),
        expectedResult: z.string().min(1),
      })
      .strict()
      .optional(),
    exercise: z
      .object({
        prompt: z.string().min(1),
        answer: z.string().min(1),
        expectedResult: z.string().min(1),
      })
      .strict()
      .optional(),
    holdReason: z.string().optional(),
    constraintConsistency: ExplanationTextSchema.optional(),
    reviewMode: z.enum(['self', 'third_party']).optional(),
    sectionOverrides: z
      .object({
        reasoning: ExplanationTextSchema.optional(),
        technique: ExplanationTextSchema.optional(),
        problemSpecificElements: ExplanationTextSchema.optional(),
        reviewAdvice: ExplanationTextSchema.optional(),
        implementationNotes: ExplanationTextSchema.optional(),
      })
      .strict()
      .optional(),
    riskReasons: z
      .array(
        z.enum(['official_source_conflict', 'independent_proof', 'major_classification_change']),
      )
      .optional(),
    sourceVerification: z
      .object({ url: z.string(), checkedAt: z.string(), reason: z.string() })
      .optional(),
  })
  .strict();
export type ProblemAuthoringDetails = z.infer<typeof ProblemAuthoringDetailsSchema>;

// Flag long verbatim repetitions for editorial review, excluding executable examples.
export const findExplanationRepetition = (reasoning: string, correctness: string) => {
  const sentences = (value: string): string[] =>
    value
      .replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/gu, '')
      .split(/(?<=[。！？])|\r?\n+/u)
      .map((sentence) => sentence.replace(/\s+/gu, ' ').trim())
      .filter(Boolean);
  const seen = new Set<string>();
  const withinReasoning = new Set<string>();
  const correctnessSentences = new Set(sentences(correctness));
  const acrossSections = new Set<string>();
  for (const sentence of sentences(reasoning)) {
    if (sentence.length >= 35 && seen.has(sentence)) withinReasoning.add(sentence);
    if (sentence.length >= 25 && correctnessSentences.has(sentence)) acrossSections.add(sentence);
    seen.add(sentence);
  }
  return { withinReasoning: [...withinReasoning], acrossSections: [...acrossSections] };
};
const SECTION_TITLES = {
  reasoning: '考察',
  technique: '典型の発動条件',
  problemSpecificElements: '問題固有の要素',
  correctness: '正当性',
  implementationNotes: '実装上の注意',
  reviewAdvice: '復習の核',
} as const;
const ABBREVIATED_SECTION_TITLES = {
  differences: '差分',
  implementationNotes: '実装上の注意',
} as const;
const sectionTitles = (kind: unknown) =>
  kind === 'full' ? SECTION_TITLES : ABBREVIATED_SECTION_TITLES;
const list = (items: readonly string[]) => items.map((s) => `- ${s}`).join('\n');
const readerFacingExclusions = (topics: readonly string[]): string[] =>
  topics.filter((topic) => !topic.includes('実装部品だけを偶然共有する解法'));
const protectMathematicalLinks = (text: string): string =>
  text.replace(
    /(\$\$[^\n]*?\$\$|^\$\$[ \t]*\n[\s\S]*?\n\$\$[ \t]*$)|(?<!\\)(\[[^\]\n]+\])\((?!https?:|src\/|#)/gmu,
    (_match, math: string | undefined, bracket: string | undefined) =>
      math ?? `\\${bracket ?? ''}(`,
  );
// Keep validation fields in one copy as prose. Comment boundaries let the reader-facing
// headings follow the writing skill rather than mirroring the validation schema.
const SKILL_READING_FORMAT = 'cp-explanation-v1';
const skillSections = [
  'summary',
  'reasoning',
  'problemSpecificElements',
  'correctness',
  'time',
  'space',
  'constraintConsistency',
  'implementationNotes',
  'technique',
  'reviewAdvice',
] as const;
const blockStart = (key: (typeof skillSections)[number]) => `<!-- explanation:${key} -->\n\n`;
const blockEnd = (key: (typeof skillSections)[number]) => `\n\n<!-- /explanation:${key} -->`;
const proseBlock = (key: (typeof skillSections)[number], value: unknown) =>
  `${blockStart(key)}${String(value)}${blockEnd(key)}`;

const renderSkillReading = (sections: ProblemAuthoringUnit['sections']) => {
  const complexity = sections.complexity as { time: string; space: string };
  return [
    '## 問題の要約',
    proseBlock('summary', sections.summary),
    '## 解法の考察',
    proseBlock('reasoning', sections.reasoning),
    proseBlock('problemSpecificElements', sections.problemSpecificElements),
    proseBlock('correctness', sections.correctness),
    proseBlock('time', complexity.time),
    proseBlock('space', complexity.space),
    proseBlock('constraintConsistency', sections.constraintConsistency),
    '## C++23 実装例',
    proseBlock('implementationNotes', sections.implementationNotes),
    '## 復習ポイント',
    proseBlock('technique', sections.technique),
    proseBlock('reviewAdvice', sections.reviewAdvice),
  ].join('\n\n');
};
const skillHeadingAliases = {
  考察: '解法の考察',
  正当性: '解法の考察',
  問題固有の要素: '解法の考察',
  計算量と制約: '解法の考察',
  時間: '解法の考察',
  空間: '解法の考察',
  制約との対応: '解法の考察',
  実装上の注意: 'c23-実装例',
  典型の発動条件: '復習ポイント',
  復習の核: '復習ポイント',
};

export const renderProblemAuthoringDocument = (
  value: ProblemAuthoringUnit,
  title: string,
  links: {
    home: string;
    outcomes: readonly string[];
    sources: readonly string[];
    prerequisites: readonly string[];
  },
): string => {
  const unit = ProblemAuthoringUnitSchema.parse(value);
  const { sections, ...metadata } = unit;
  const useSkillReading = unit.kind === 'full' && typeof sections.summary === 'string';
  const paragraphs = Object.entries(sectionTitles(unit.kind))
    .map(([key, heading]) => `## ${heading}\n\n${String(sections[key])}`)
    .join('\n\n');
  const complexity = sections.complexity as { time: string; space: string };
  const prerequisites = links.prerequisites.length
    ? `先に読む単元:\n\n${list(links.prerequisites)}\n\n`
    : '';
  const exclusions = readerFacingExclusions(unit.excludedTopics);
  const excludedTopics = exclusions.length
    ? `この解説で扱わないこと:\n\n${list(exclusions)}\n\n`
    : '';
  const complexityText =
    unit.kind === 'full'
      ? `## 計算量と制約\n\n### 時間\n\n${complexity.time}\n\n### 空間\n\n${complexity.space}\n\n### 制約との対応\n\n${String(sections.constraintConsistency)}\n\n`
      : '';
  const body =
    `## 学習の位置\n\n${links.home}\n\n${list(links.outcomes)}\n\n${prerequisites}${excludedTopics}` +
    (useSkillReading
      ? `${renderSkillReading(sections)}\n\n`
      : `${paragraphs}\n\n${complexityText}`) +
    `## 出典\n\n${list(links.sources)}\n`;
  const reading = useSkillReading
    ? `readingFormat: ${SKILL_READING_FORMAT}\nheadingAliases: ${JSON.stringify(skillHeadingAliases)}\n`
    : '';
  return `---\ntitle: ${JSON.stringify(title)}\ndraft: true\n${reading}authoringUnit: ${JSON.stringify(metadata)}\n---\n\n${protectMathematicalLinks(body)}`;
};
const between = (body: string, start: string, end: string): string => {
  const offset = body.indexOf(start);
  if (offset < 0) throw new Error(`AUTHORING_SECTION_MISSING:${start.trim()}`);
  const from = offset + start.length;
  const to = body.indexOf(end, from);
  if (to < 0) throw new Error(`AUTHORING_SECTION_END_MISSING:${end.trim()}`);
  return body.slice(from, to).trim();
};
export const readProblemAuthoringDocument = (
  text: string,
): { unit: ProblemAuthoringUnit; body: string; title: string } => {
  const { frontmatter, content } = parseFrontmatter(text);
  if (
    frontmatter.draft !== true ||
    typeof frontmatter.title !== 'string' ||
    typeof frontmatter.authoringUnit !== 'object' ||
    frontmatter.authoringUnit === null
  )
    throw new Error('AUTHORING_DRAFT_FRONTMATTER_REQUIRED');
  const sections: Record<string, unknown> = {};
  const kind = (frontmatter.authoringUnit as Record<string, unknown>).kind;
  const full = kind === 'full';
  if (frontmatter.readingFormat !== undefined) {
    if (!full || frontmatter.readingFormat !== SKILL_READING_FORMAT)
      throw new Error('AUTHORING_SECTION_UNKNOWN_READING_FORMAT');
    for (const key of skillSections) {
      const start = blockStart(key);
      const end = blockEnd(key);
      if (
        content.indexOf(start) !== content.lastIndexOf(start) ||
        content.indexOf(end) !== content.lastIndexOf(end)
      )
        throw new Error(`AUTHORING_SECTION_DUPLICATE:${key}`);
      sections[key] = between(content, start, end);
    }
    const { time, space, ...prose } = sections;
    return {
      unit: ProblemAuthoringUnitSchema.parse({
        ...frontmatter.authoringUnit,
        sections: { ...prose, complexity: { time, space } },
      }),
      body: content,
      title: frontmatter.title,
    };
  }
  const headings = Object.entries(sectionTitles(kind));
  for (const [i, [key, title]] of headings.entries())
    sections[key] = between(
      content,
      `## ${title}\n\n`,
      `\n\n## ${headings[i + 1]?.[1] ?? (full ? '計算量と制約' : '出典')}\n`,
    );
  if (full) {
    sections.complexity = {
      time: between(content, '### 時間\n\n', '\n\n### 空間\n'),
      space: between(content, '### 空間\n\n', '\n\n### 制約との対応\n'),
    };
    sections.constraintConsistency = between(content, '### 制約との対応\n\n', '\n\n## 出典\n');
  }
  return {
    unit: ProblemAuthoringUnitSchema.parse({ ...frontmatter.authoringUnit, sections }),
    body: content,
    title: frontmatter.title,
  };
};
