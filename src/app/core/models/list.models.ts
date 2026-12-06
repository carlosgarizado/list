export type CategoryColor =
  'purple' | 'orange' | 'green' | 'blue' | 'pink' | 'yellow';

export type AppTab = 'tasks' | 'categories';

export interface Category {
  id: string;
  name: string;
  color: CategoryColor;
}

export interface Task {
  id: string;
  title: string;
  categoryId: string | null;
  completed: boolean;
  createdAt: number;
}

export interface TaskDraft {
  title: string;
  categoryId: string | null;
}

export interface CategoryDraft {
  name: string;
  color: CategoryColor;
}

export interface ListState {
  version: 1;
  tasks: Task[];
  categories: Category[];
}