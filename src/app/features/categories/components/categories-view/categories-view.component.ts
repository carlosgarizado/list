import {
  ChangeDetectionStrategy,
  Component,
  computed,
  output,
  signal
} from '@angular/core';

import {
  IonModal,
  IonList,
  IonButton,
  IonNote
} from '@ionic/angular';

import { Category, CategoryDraft } from '../../../../core/models/list.models';
import { TaskStore } from '../../../../core/services/task-store.service';
import { ConfirmationDialogComponent } from '../../../../shared/confirmation-dialog/confirmation-dialog.component';
import { EmptyStateComponent } from '../../../../shared/empty-state/empty-state.component';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { CategoryCardComponent } from '../category-card/category-card.component';
import { CategoryFormComponent } from '../category-form/category-form.component';

@Component({
  selector: 'app-categories-view',
  imports: [
    IonModal,
    IonList,
    IonButton,
    IonNote,
    CategoryCardComponent,
    CategoryFormComponent,
    ConfirmationDialogComponent,
    EmptyStateComponent,
    IconComponent
  ],
  templateUrl: './categories-view.component.html',
  styleUrl: './categories-view.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoriesViewComponent {
  announced = output<string>();

  categoryModalOpen = signal(false);
  editedCategory = signal<Category | null>(null);
  deletionPending = signal(false);
  formError = signal('');

  deletionDescription = computed(() => {
    const category = this.editedCategory();

    return category
      ? `Se eliminará "${category.name}". Sus tareas quedarán sin categoría.`
      : '';
  });

  constructor(public store: TaskStore) { }

  openCategoryForm(category: Category | null = null): void {
    this.editedCategory.set(category);
    this.deletionPending.set(false);
    this.formError.set('');
    this.categoryModalOpen.set(true);
  }

  saveCategory(draft: CategoryDraft): void {
    const categoryId = this.editedCategory()?.id ?? null;

    if (!this.store.saveCategory(draft, categoryId)) {
      this.formError.set(this.store.errorMessage());
      return;
    }

    this.categoryModalOpen.set(false);
    this.announced.emit('Categoría guardada.');
  }

  confirmCategoryDeletion(): void {
    const category = this.editedCategory();

    if (!category) {
      return;
    }

    if (!this.store.deleteCategory(category.id)) {
      this.formError.set(this.store.errorMessage());
      return;
    }

    this.categoryModalOpen.set(false);
    this.announced.emit('Categoría eliminada.');
  }
}