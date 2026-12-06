import { ComponentFixture, TestBed } from '@angular/core/testing';

import { storageKey, taskPageSize } from '../../../../core/constants/list.constants';
import { TaskStore } from '../../../../core/services/task-store.service';
import { TasksViewComponent } from './tasks-view.component';

describe('TasksViewComponent', () => {
  let component: TasksViewComponent;
  let fixture: ComponentFixture<TasksViewComponent>;
  let store: TaskStore;

  beforeEach(async () => {
    localStorage.removeItem(storageKey);

    await TestBed.configureTestingModule({
      imports: [TasksViewComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TasksViewComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(TaskStore);
  });

  afterEach(() => {
    localStorage.removeItem(storageKey);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display all tasks by default', () => {
    store.addTask({ title: 'Task 1', categoryId: 'work' });
    store.addTask({ title: 'Task 2', categoryId: 'personal' });

    expect(component.selectedCategoryId()).toBe('all');
    expect(component.filteredTasks()).toHaveLength(2);
  });

  it('should filter tasks by category', () => {
    store.addTask({ title: 'Work task', categoryId: 'work' });
    store.addTask({ title: 'Personal task', categoryId: 'personal' });

    component.selectCategory('work');

    expect(component.filteredTasks()).toHaveLength(1);
    expect(component.filteredTasks()[0].categoryId).toBe('work');
  });

  it('should filter uncategorized tasks', () => {
    store.addTask({ title: 'Work task', categoryId: 'work' });
    store.addTask({ title: 'Uncategorized task', categoryId: null });

    component.selectCategory('uncategorized');

    expect(component.filteredTasks()).toHaveLength(1);
    expect(component.filteredTasks()[0].categoryId).toBeNull();
  });

  it('should reset pagination when changing category', () => {
    component.currentPage.set(2);
    component.selectCategory('work');

    expect(component.currentPage()).toBe(1);
    expect(component.visiblePage()).toBe(1);
  });

  it('should paginate tasks', () => {
    for (let index = 0; index < taskPageSize + 1; index++) {
      store.addTask({
        title: `Task ${index}`,
        categoryId: null
      });
    }

    expect(component.pageCount()).toBe(2);
    expect(component.visibleTasks()).toHaveLength(taskPageSize);

    component.currentPage.set(2);

    expect(component.visibleTasks()).toHaveLength(1);
  });

  it('should return to the previous page after deleting the last task', () => {
    for (let index = 0; index < taskPageSize + 1; index++) {
      store.addTask({
        title: `Task ${index}`,
        categoryId: null
      });
    }

    component.currentPage.set(2);
    component.taskToDelete.set(component.visibleTasks()[0]);

    component.confirmTaskDeletion();

    expect(component.currentPage()).toBe(1);
    expect(component.visiblePage()).toBe(1);
    expect(component.pageCount()).toBe(1);
    expect(component.visibleTasks()).toHaveLength(taskPageSize);
  });

  it('should open the task form and clear previous errors', () => {
    component.formError.set('Previous error');

    component.openTaskForm();

    expect(component.taskModalOpen()).toBe(true);
    expect(component.formError()).toBe('');
  });

  it('should save a task and close the form', () => {
    component.openTaskForm();

    component.saveTask({
      title: 'Preparar demo',
      categoryId: 'work'
    });

    expect(store.tasks()).toHaveLength(1);
    expect(component.taskModalOpen()).toBe(false);
  });

  it('should keep the form open when saving fails', () => {
    component.openTaskForm();

    component.saveTask({
      title: ' ',
      categoryId: null
    });

    expect(component.taskModalOpen()).toBe(true);
    expect(component.formError()).not.toBe('');
    expect(store.tasks()).toHaveLength(0);
  });

  it('should toggle a task completion', () => {
    store.addTask({ title: 'Demo', categoryId: null });

    const taskId = store.tasks()[0].id;

    component.toggleTask(taskId);

    expect(store.tasks()[0].completed).toBe(true);
  });

  it('should delete the selected task and close the confirmation', () => {
    store.addTask({ title: 'Demo', categoryId: null });

    component.taskToDelete.set(store.tasks()[0]);
    component.confirmTaskDeletion();

    expect(store.tasks()).toHaveLength(0);
    expect(component.taskToDelete()).toBeNull();
  });

  it('should not delete tasks when none is selected', () => {
    store.addTask({ title: 'Demo', categoryId: null });

    component.confirmTaskDeletion();

    expect(store.tasks()).toHaveLength(1);
  });

  it('should include the task title in the deletion description', () => {
    store.addTask({ title: 'Preparar demo', categoryId: null });

    component.taskToDelete.set(store.tasks()[0]);

    expect(component.deletionDescription()).toContain('Preparar demo');
  });
});