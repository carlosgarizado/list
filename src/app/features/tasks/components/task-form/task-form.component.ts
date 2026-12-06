import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonList,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonText
} from '@ionic/angular';

import type { Category, TaskDraft } from '../../../../core/models/list.models';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { taskTitleMaxLength } from '../../../../core/constants/list.constants';

@Component({
  selector: 'app-task-form',
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonList,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonText,
    ReactiveFormsModule,
    IconComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {
  categories = input.required<Category[]>();
  errorMessage = input('');
  saved = output<TaskDraft>();
  cancelled = output<void>();
  categorySelectOptions = { header: 'Categoría' };
  maxLength = taskTitleMaxLength;

  taskForm = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(taskTitleMaxLength),
        Validators.pattern(/\S/)
      ]
    }),
    categoryId: new FormControl('', {
      nonNullable: true
    })
  });

  submitTask(): void {
    this.taskForm.markAllAsTouched();

    if (this.taskForm.invalid) {
      return;
    }

    const { title, categoryId } = this.taskForm.getRawValue();

    this.saved.emit({
      title: title.trim(),
      categoryId: categoryId || null
    });
  }
}