import { TestBed } from '@angular/core/testing';
import { storageKey } from '../constants/list.constants';
import { TaskStore } from './task-store.service';

describe('TaskStore', () => {
  let store: TaskStore;

  beforeEach(() => {
    localStorage.removeItem(storageKey);

    TestBed.configureTestingModule({});
    store = TestBed.inject(TaskStore);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem(storageKey);
  });

  it('should create the store', () => {
    expect(store).toBeTruthy();
  });

  it('should initialize with no tasks and three categories', () => {
    expect(store.tasks()).toEqual([]);
    expect(store.categories()).toHaveLength(3);
  });

  it('should add a task', () => {
    const result = store.addTask({
      title: 'Preparar demo',
      categoryId: 'work'
    });

    expect(result).toBe(true);
    expect(store.tasks()).toHaveLength(1);
    expect(store.tasks()[0]).toMatchObject({
      title: 'Preparar demo',
      categoryId: 'work',
      completed: false
    });
  });

  it('should trim the task title', () => {
    store.addTask({
      title: '  Preparar demo  ',
      categoryId: null
    });

    expect(store.tasks()[0].title).toBe('Preparar demo');
  });

  it('should toggle a task completion', () => {
    store.addTask({ title: 'Demo', categoryId: null });

    const taskId = store.tasks()[0].id;

    store.toggleTask(taskId);

    expect(store.tasks()[0].completed).toBe(true);
    expect(store.completedCount()).toBe(1);

    store.toggleTask(taskId);

    expect(store.tasks()[0].completed).toBe(false);
    expect(store.completedCount()).toBe(0);
  });

  it('should delete a task', () => {
    store.addTask({ title: 'Demo', categoryId: null });

    const taskId = store.tasks()[0].id;

    store.toggleTask(taskId);
    store.deleteTask(taskId);

    expect(store.tasks()).toHaveLength(0);
    expect(store.completedCount()).toBe(0);
  });

  it('should reject an empty task title', () => {
    const result = store.addTask({
      title: '   ',
      categoryId: null
    });

    expect(result).toBe(false);
    expect(store.tasks()).toHaveLength(0);
    expect(localStorage.getItem(storageKey)).toBeNull();
  });

  it('should reject a task with an invalid category', () => {
    const result = store.addTask({
      title: 'Demo',
      categoryId: 'missing'
    });

    expect(result).toBe(false);
    expect(store.tasks()).toHaveLength(0);
    expect(localStorage.getItem(storageKey)).toBeNull();
  });

  it('should create a category', () => {
    const result = store.saveCategory({
      name: 'Proyectos',
      color: 'blue'
    });

    expect(result).toBe(true);
    expect(store.categories()).toHaveLength(4);
    expect(store.categories()).toContainEqual(
      expect.objectContaining({
        name: 'Proyectos',
        color: 'blue'
      })
    );
  });

  it('should reject duplicate category names', () => {
    const result = store.saveCategory({
      name: ' trabajo ',
      color: 'blue'
    });

    expect(result).toBe(false);
    expect(store.categories()).toHaveLength(3);
    expect(store.categoryMap().get('work')?.color).toBe('purple');
  });

  it('should edit a category', () => {
    store.addTask({ title: 'Demo', categoryId: 'work' });

    const result = store.saveCategory({
      name: 'Proyectos',
      color: 'blue'
    }, 'work');

    expect(result).toBe(true);
    expect(store.categoryMap().get('work')).toMatchObject({
      name: 'Proyectos',
      color: 'blue'
    });

    expect(store.tasks()[0].categoryId).toBe('work');
  });

  it('should delete a category without deleting its tasks', () => {
    store.addTask({ title: 'Demo', categoryId: 'work' });

    store.deleteCategory('work');

    expect(store.categoryMap().has('work')).toBe(false);
    expect(store.tasks()).toHaveLength(1);
    expect(store.tasks()[0].categoryId).toBeNull();
  });

  it('should count tasks by category', () => {
    store.addTask({ title: 'Task 1', categoryId: 'work' });
    store.addTask({ title: 'Task 2', categoryId: 'work' });
    store.addTask({ title: 'Task 3', categoryId: 'personal' });

    expect(store.categoryCounts().get('work')).toBe(2);
    expect(store.categoryCounts().get('personal')).toBe(1);
  });

  it('should restore saved tasks after reloading', () => {
    store.addTask({ title: 'Demo', categoryId: 'work' });
    store.toggleTask(store.tasks()[0].id);

    store.reload();

    expect(store.tasks()).toHaveLength(1);
    expect(store.tasks()[0]).toMatchObject({
      title: 'Demo',
      categoryId: 'work',
      completed: true
    });

    expect(store.completedCount()).toBe(1);
  });

  it('should keep the previous state when saving fails', () => {
    store.addTask({
      title: 'Existing task',
      categoryId: null
    });

    const previousState = store.tasks();
    const previousData = localStorage.getItem(storageKey);

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage error');
    });

    const result = store.addTask({
      title: 'New task',
      categoryId: null
    });

    expect(result).toBe(false);
    expect(store.tasks()).toEqual(previousState);
    expect(localStorage.getItem(storageKey)).toBe(previousData);
    expect(store.errorMessage()).toBe(
      'No se pudieron guardar los cambios.'
    );
  });

  it('should not overwrite corrupted stored data', () => {
    localStorage.setItem(storageKey, '{broken data');

    store.reload();

    const result = store.addTask({
      title: 'Demo',
      categoryId: null
    });

    expect(result).toBe(false);
    expect(localStorage.getItem(storageKey)).toBe('{broken data');
    expect(store.errorMessage()).toBe(
      'No se pudieron recuperar los datos locales.'
    );
  });
});