import { ComponentFixture, TestBed } from '@angular/core/testing';

import type { Task } from '../../../../core/models/list.models';
import { TaskCardComponent } from './task-card.component';

describe('TaskCardComponent', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;
  let host: HTMLElement;
  let task: Task;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCardComponent]
    }).compileComponents();

    task = {
      id: 'task-1',
      title: 'Preparar demo',
      categoryId: null,
      completed: false,
      createdAt: 1
    };

    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;

    fixture.componentRef.setInput('task', task);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the task title', () => {
    expect(host.textContent).toContain('Preparar demo');
  });

  it('should display an uncategorized task', () => {
    expect(host.textContent).toContain('Sin categoría');
  });

  it('should apply the completed class when the task is completed', () => {
    fixture.componentRef.setInput('task', {
      ...task,
      completed: true
    });

    fixture.detectChanges();

    expect(
      host.querySelector('.task-card')?.classList.contains('completed')
    ).toBe(true);
  });

  it('should emit the task id when toggled', () => {
    const toggled = vi.spyOn(component.taskToggled, 'emit');

    host.querySelector('ion-checkbox')?.dispatchEvent(
      new CustomEvent('ionChange', {
        detail: { checked: true },
        bubbles: true
      })
    );

    expect(toggled).toHaveBeenCalledWith(task.id);
    expect(task.completed).toBe(false);
  });

  it('should emit the task when deleting', () => {
    const deleted = vi.spyOn(component.taskDeleted, 'emit');

    host.querySelector('ion-button')?.click();

    expect(deleted).toHaveBeenCalledWith(task);
  });
});