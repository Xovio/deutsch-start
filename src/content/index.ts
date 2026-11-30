import type { HelpContent, Item, Lesson, Module } from './types';
import m1 from './m1.json';
import m2 from './m2.json';
import helpJson from './help.json';

export const modules: Module[] = [m1, m2];
export const help: HelpContent = helpJson;

const itemIndex = new Map<string, { item: Item; lesson: Lesson; module: Module }>();
for (const module of modules) {
  for (const lesson of module.lessons) {
    for (const item of lesson.items) {
      if (itemIndex.has(item.id)) console.error(`Duplicate item id: ${item.id}`);
      itemIndex.set(item.id, { item, lesson, module });
    }
  }
}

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
