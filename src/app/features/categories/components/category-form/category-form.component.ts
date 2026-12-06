import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';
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
  IonRadioGroup,
  IonRadio,
  IonText
} from '@ionic/angular';

import { categoryColors, categoryNameMaxLength } from '../../../../core/constants/list.constants';
import type { Category, CategoryColor, CategoryDraft } from '../../../../core/models/list.models';
import { IconComponent } from '../../../../shared/icon/icon.component';

@Component({
  selector: 'app-category-form',
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonList,
    IonInput,
    IonRadioGroup,
    IonRadio,
    IonText,
    ReactiveFormsModule,
    IconComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss'
})
export class CategoryFormComponent {
  category = input<Category | null>(null);
  errorMessage = input('');
  saved = output<CategoryDraft>();
  cancelled = output<void>();
  deletionRequested = output<void>();
  colors = categoryColors;
  maxLength = categoryNameMaxLength;

  colorLabels: Record<CategoryColor, string> = {
    purple: 'Violeta',
    orange: 'Naranja',
    green: 'Verde',
    blue: 'Azul',
    pink: 'Rosa',
    yellow: 'Amarillo'
  };

  categoryForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(categoryNameMaxLength),
        Validators.pattern(/\S/)
      ]
    }),
    color: new FormControl<CategoryColor>('purple', {
      nonNullable: true
    })
  });

  constructor() {
    effect(() => {
      const category = this.category();

      this.categoryForm.reset({
        name: category?.name ?? '',
        color: category?.color ?? 'purple'
      });
    });
  }

  submitCategory(): void {
    this.categoryForm.markAllAsTouched();

    if (this.categoryForm.invalid) {
      return;
    }
    const { name, color } = this.categoryForm.getRawValue();
    this.saved.emit({
      name: name.trim(),
      color
    });
  }
}