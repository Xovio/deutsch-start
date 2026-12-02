import type { ArticleContent, DtzContent, HelpContent, Item, KnowledgeContent, LetterContent, Lesson, Module, WritingTask } from './types';
import m0 from './m0.json';
import m1 from './m1.json';
import m2 from './m2.json';
import m3 from './m3.json';
import m4 from './m4.json';
import m5 from './m5.json';
import m6 from './m6.json';
import m7 from './m7.json';
import m8 from './m8.json';
import m9 from './m9.json';
import m10 from './m10.json';
import m11 from './m11.json';
import helpJson from './help.json';
import knowledgeJson from './knowledge.json';
import articlesJson from './articles.json';
import lettersJson from './letters.json';
import writingJson from './writing.json';
import dtzJson from './dtz.json';

// Display order = priority in the first weeks (ids stay; m11 "Unterwegs" is A1 and needed early).
export const modules: Module[] = [m0, m1, m2, m3, m4, m5, m11, m6, m7, m8, m9, m10] as Module[];
export const help: HelpContent = helpJson;
export const knowledge: KnowledgeContent = knowledgeJson;
export const articleContent = articlesJson as ArticleContent;
export const letterContent = lettersJson as LetterContent;
export const writingTasks = (writingJson as { tasks: WritingTask[] }).tasks;
export const dtz = dtzJson as DtzContent;

const itemIndex = new Map<string, { item: Item; lesson: Lesson; module: Module }>();
for (const module of modules) {
  for (const lesson of module.lessons) {
    for (const item of lesson.items) {
      if (itemIndex.has(item.id)) console.error(`Duplicate item id: ${item.id}`);
      itemIndex.set(item.id, { item, lesson, module });
    }
  }
}

/** All "Ich kann …" milestones in course order, with their lesson and module. */
export const canDos = modules.flatMap((module) => module.lessons.map((lesson) => ({ canDo: lesson.canDo, lesson, module })));

export function findItem(id: string) {
  return itemIndex.get(id);
}

export function findModule(id: string): Module | undefined {
  return modules.find((m) => m.id === id);
}

export function findLesson(id: string): { lesson: Lesson; module: Module } | undefined {
  for (const module of modules) {
    const lesson = module.lessons.find((l) => l.id === id);
    if (lesson) return { lesson, module };
  }
  return undefined;
}
