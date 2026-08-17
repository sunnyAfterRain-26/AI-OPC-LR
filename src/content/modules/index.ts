import { createLessonCover } from '@/content/lessonCovers';
import { MODULE_ENHANCEMENTS } from '@/content/moduleEnhancements';
import type { BaseLesson, BaseModuleContent, ContentDifficulty, Lesson, ModuleContent, ModuleId, SourceLink } from '@/types/course';

import { aiGroupModule } from './aiGroup';

const MODULE_METADATA: Record<ModuleId, {
  estimatedTime: string;
  difficulty: ContentDifficulty;
  audience: string[];
  tags: string[];
  prerequisites: string[];
}> = {
  'ai-group': {
    estimatedTime: '20-25 分钟',
    difficulty: 'beginner',
    audience: ['准备参加 Code RISE的用户', '希望了解额度、倍率和Code RISE规则的团友'],
    tags: ['Code RISE', 'CR额度', '动态倍率', '额度转让', '隐私规则', '入团方式'],
    prerequisites: [],
  },
};

const extractLessonSlug = (image: string) => image.startsWith('cover://') ? image.replace('cover://', '') : image;

const getLessonBody = (lesson: BaseLesson): (() => Promise<string>) => {
  const fallback = lesson.fullContent.map((item) => `## ${item.subtitle}\n\n${item.text}`).join('\n\n');
  return () => Promise.resolve(fallback);
};

const enrichLesson = (
  moduleId: ModuleId,
  lesson: BaseLesson,
  difficulty: ContentDifficulty,
  audience: string[],
  tags: string[],
  prerequisites: string[],
  updatedAt: string,
): Lesson => {
  const slug = extractLessonSlug(lesson.image);
  return {
    slug,
    title: lesson.title,
    content: lesson.content,
    image: createLessonCover(moduleId, lesson.title, lesson.content, slug),
    details: lesson.details,
    body: getLessonBody(lesson),
    estimatedTime: `${lesson.details.length * 5} 分钟`,
    difficulty,
    audience,
    tags: [...new Set([...tags, slug.replace(/-/g, ' '), lesson.title])],
    prerequisites,
    updatedAt,
    sources: MODULE_ENHANCEMENTS[moduleId].sources,
  };
};

const enrichModule = (moduleId: ModuleId, moduleContent: BaseModuleContent): ModuleContent => {
  const metadata = MODULE_METADATA[moduleId];
  const updatedAt = MODULE_ENHANCEMENTS[moduleId].lastVerifiedOn;
  return {
    ...moduleContent,
    estimatedTime: metadata.estimatedTime,
    difficulty: metadata.difficulty,
    audience: metadata.audience,
    tags: metadata.tags,
    prerequisites: metadata.prerequisites,
    updatedAt,
    lessons: moduleContent.lessons.map((lesson) => enrichLesson(moduleId, lesson, metadata.difficulty, metadata.audience, metadata.tags, metadata.prerequisites, updatedAt)),
  };
};

export const MODULE_CONTENT: Record<ModuleId, ModuleContent> = {
  'ai-group': enrichModule('ai-group', aiGroupModule),
};
