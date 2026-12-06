import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IonInput } from '@ionic/angular';

import { taskTitleMaxLength } from '../../../../core/constants/list.constants';
import { TaskFormComponent } from './task-form.component';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('categories', [
      { id: 'work', name: 'Trabajo', color: 'purple' }
    ]);

    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with default values', () => {
    expect(component.taskForm.getRawValue()).toEqual({
      title: '',
      categoryId: ''
    });
  });

  it('should reject an empty task title', () => {
    const saved = vi.spyOn(component.saved, 'emit');

    component.taskForm.controls.title.setValue('');
    component.submitTask();

    expect(component.taskForm.invalid).toBe(true);
    expect(component.taskForm.controls.title.touched).toBe(true);
    expect(saved).not.toHaveBeenCalled();
  });

  it('should reject a task title containing only spaces', () => {
    const saved = vi.spyOn(component.saved, 'emit');

    component.taskForm.controls.title.setValue('   ');
    component.submitTask();

    expect(component.taskForm.invalid).toBe(true);
    expect(saved).not.toHaveBeenCalled();
  });

  it('should reject a task title exceeding the maximum length', () => {
    const saved = vi.spyOn(component.saved, 'emit');

    component.taskForm.controls.title.setValue(
      'a'.repeat(taskTitleMaxLength + 1)
    );

    component.submitTask();

    expect(component.taskForm.invalid).toBe(true);
    expect(saved).not.toHaveBeenCalled();
  });

  it('should emit a task without a category', () => {
    const saved = vi.spyOn(component.saved, 'emit');

    component.taskForm.controls.title.setValue('Preparar demo');
    component.submitTask();

    expect(saved).toHaveBeenCalledWith({
      title: 'Preparar demo',
      categoryId: null
    });
  });

  it('should emit a task with the selected category', () => {
    const saved = vi.spyOn(component.saved, 'emit');

    component.taskForm.setValue({
      title: 'Preparar demo',
      categoryId: 'work'
    });

    component.submitTask();

    expect(saved).toHaveBeenCalledWith({
      title: 'Preparar demo',
      categoryId: 'work'
    });
  });

  it('should trim the task title before saving', () => {
    const saved = vi.spyOn(component.saved, 'emit');

    component.taskForm.controls.title.setValue('  Preparar demo  ');
    component.submitTask();

    expect(saved).toHaveBeenCalledWith({
      title: 'Preparar demo',
      categoryId: null
    });
  });

  it('should configure the Ionic input validation message', () => {
    const input: IonInput = fixture.debugElement
      .query(By.directive(IonInput)).componentInstance;

    expect(input.errorText).toBe('Escribe el nombre de la tarea.');
    expect(input.maxlength).toBe(taskTitleMaxLength);
  });
});