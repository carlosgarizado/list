import { computed, inject, Injectable, signal } from '@angular/core';

import {
  categoryColors,
  categoryNameMaxLength,
  taskTitleMaxLength
} from '../constants/list.constants';

import {
  Category,
  CategoryDraft,
  ListState,
  Task,
  TaskDraft
} from '../models/list.models';

import { ListStorageService } from './list-storage.service';

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private storage = inject(ListStorageService);
  private state = signal<ListState>(this.createInitialState());
  private error = signal('');
  private readFailed = false;

  errorMessage = this.error.asReadonly();

  tasks = computed(() => this.state().tasks);
  categories = computed(() => this.state().categories);

  categoryMap = computed(() =>
    new Map(this.categories().map(category => [category.id, category]))
  );

  completedCount = computed(() =>
    this.tasks().filter(task => task.completed).length
  );

  categoryCounts = computed(() => {
    const counts = new Map<string, number>();

    for (const task of this.tasks()) {
      if (task.categoryId) {
        counts.set(
          task.categoryId,
          (counts.get(task.categoryId) ?? 0) + 1
        );
      }
    }

    return counts;
  });

  constructor() {
    this.reload();
  }

  reload(): void {
    try {
      const state = this.storage.readState();

      this.state.set(state ?? this.createInitialState());
      this.readFailed = false;
      this.error.set('');
    } catch {
      this.readFailed = true;
      this.error.set('No se pudieron recuperar los datos locales.');
    }
  }

  addTask(draft: TaskDraft): boolean {
    if (!this.isValidTask(draft)) {
      return this.fail('Los datos de la tarea no son válidos.');
    }

    const task: Task = {
      id: crypto.randomUUID(),
      title: draft.title.trim(),
      categoryId: draft.categoryId,
      completed: false,
      createdAt: Date.now()
    };

    return this.saveState({
      ...this.state(),
      tasks: [task, ...this.tasks()]
    });
  }

  toggleTask(taskId: string): boolean {
    const tasks = this.tasks().map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    );

    return this.saveState({
      ...this.state(),
      tasks
    });
  }

  deleteTask(taskId: string): boolean {
    const tasks = this.tasks().filter(task => task.id !== taskId);

    return this.saveState({
      ...this.state(),
      tasks
    });
  }

  saveCategory(
    draft: CategoryDraft,
    categoryId: string | null = null
  ): boolean {
    const name = draft.name.trim();

    if (!name || name.length > categoryNameMaxLength) {
      return this.fail(
        `El nombre debe tener entre 1 y ${categoryNameMaxLength} caracteres.`
      );
    }

    if (!categoryColors.includes(draft.color)) {
      return this.fail('Selecciona un color válido.');
    }

    if (categoryId && !this.categoryMap().has(categoryId)) {
      return this.fail('La categoría no existe.');
    }

    const duplicate = this.categories().some(category =>
      category.id !== categoryId &&
      category.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
      return this.fail('Ya existe una categoría con ese nombre.');
    }

    const category: Category = {
      id: categoryId ?? crypto.randomUUID(),
      name,
      color: draft.color
    };

    const categories = categoryId
      ? this.categories().map(item =>
          item.id === categoryId ? category : item
        )
      : [...this.categories(), category];

    return this.saveState({
      ...this.state(),
      categories
    });
  }

  deleteCategory(categoryId: string): boolean {
    const categories = this.categories().filter(
      category => category.id !== categoryId
    );

    const tasks = this.tasks().map(task =>
      task.categoryId === categoryId
        ? { ...task, categoryId: null }
        : task
    );

    return this.saveState({
      ...this.state(),
      categories,
      tasks
    });
  }

  private isValidTask(draft: TaskDraft): boolean {
    const title = draft.title.trim();

    return (
      title.length > 0 &&
      title.length <= taskTitleMaxLength &&
      (
        draft.categoryId === null ||
        this.categoryMap().has(draft.categoryId)
      )
    );
  }

  private createInitialState(): ListState {
    return {
      version: 1,
      tasks: [],
      categories: [
        { id: 'work', name: 'Trabajo', color: 'purple' },
        { id: 'personal', name: 'Personal', color: 'orange' },
        { id: 'study', name: 'Estudio', color: 'green' }
      ]
    };
  }

  private saveState(state: ListState): boolean {
    if (this.readFailed) {
      return this.fail('No se pudieron recuperar los datos locales.');
    }

    try {
      this.storage.writeState(state);
      this.state.set(state);
      this.error.set('');

      return true;
    } catch {
      return this.fail('No se pudieron guardar los cambios.');
    }
  }

  private fail(message: string): boolean {
    this.error.set(message);
    return false;
  }
}