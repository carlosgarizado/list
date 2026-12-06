import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import {
  IonModal,
  IonRow,
  IonCol,
  IonNote,
  IonList,
  IonToolbar,
  IonButtons,
  IonButton,
  IonTitle,
  IonSearchbar
} from '@ionic/angular';

import { taskPageSize } from '../../../../core/constants/list.constants';
import type { Task, TaskDraft } from '../../../../core/models/list.models';
import { TaskStore } from '../../../../core/services/task-store.service';
import { RemoteConfigService } from '../../../../core/services/remote-config.service';
import { ConfirmationDialogComponent } from '../../../../shared/confirmation-dialog/confirmation-dialog.component';
import { EmptyStateComponent } from '../../../../shared/empty-state/empty-state.component';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { CategoryFilterComponent } from '../category-filter/category-filter.component';
import { ProgressSummaryComponent } from '../progress-summary/progress-summary.component';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-tasks-view',
  imports: [
    IonModal,
    IonRow,
    IonCol,
    IonNote,
    IonList,
    IonToolbar,
    IonButtons,
    IonButton,
    IonTitle,
    IonSearchbar,
    CategoryFilterComponent,
    ConfirmationDialogComponent,
    EmptyStateComponent,
    IconComponent,
    ProgressSummaryComponent,
    TaskCardComponent,
    TaskFormComponent
  ],
  templateUrl: './tasks-view.component.html',
  styleUrl: './tasks-view.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TasksViewComponent {
  announced = output<string>();
  selectedCategoryId = signal('all');
  currentPage = signal(1);
  taskModalOpen = signal(false);
  taskToDelete = signal<Task | null>(null);
  formError = signal('');
  searchTerm = signal('');

  filteredTasks = computed(() => this.filterTasks());

  pageCount = computed(() =>
    Math.max(1, Math.ceil(this.filteredTasks().length / taskPageSize))
  );

  visiblePage = computed(() =>
    Math.min(this.currentPage(), this.pageCount())
  );

  showProgressSummary = computed(() =>
    this.remoteConfig.isFeatureEnabled('show_progress_summary', true)
  );

  visibleTasks = computed(() => this.getVisibleTasks());

  deletionDescription = computed(() => {
    const task = this.taskToDelete();

    return task
      ? `"${task.title}" se eliminará de este dispositivo.`
      : '';
  });

  constructor(
    public store: TaskStore,
    private remoteConfig: RemoteConfigService
  ) {}

  selectCategory(categoryId: string): void {
    this.selectedCategoryId.set(categoryId);
    this.currentPage.set(1);
  }

  searchTasks(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  openTaskForm(): void {
    this.formError.set('');
    this.taskModalOpen.set(true);
  }

  saveTask(draft: TaskDraft): void {
    if (!this.store.addTask(draft)) {
      this.formError.set(this.store.errorMessage());
      return;
    }

    this.searchTerm.set('');
    this.selectCategory('all');
    this.taskModalOpen.set(false);
    this.announced.emit('Tarea guardada.');
  }

  toggleTask(taskId: string): void {
    if (this.store.toggleTask(taskId)) {
      this.announced.emit('Estado de la tarea actualizado.');
    }
  }

  confirmTaskDeletion(): void {
    const task = this.taskToDelete();

    if (!task) {
      return;
    }

    if (this.store.deleteTask(task.id)) {
      this.currentPage.set(this.visiblePage());
      this.taskToDelete.set(null);
      this.announced.emit('Tarea eliminada.');
    }
  }

  private filterTasks(): Task[] {
    const categoryId = this.selectedCategoryId();
    const search = this.searchTerm().trim().toLowerCase();
    const tasks = this.store.tasks();

    if (categoryId === 'all' && !search) {
      return tasks;
    }

    return tasks.filter(task => {
      const matchesCategory =
        categoryId === 'all' ||
        (categoryId === 'uncategorized' && task.categoryId === null) ||
        task.categoryId === categoryId;

      const matchesSearch =
        !search || task.title.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }

  private getVisibleTasks(): Task[] {
    const startIndex = (this.visiblePage() - 1) * taskPageSize;

    return this.filteredTasks().slice(
      startIndex,
      startIndex + taskPageSize
    );
  }
}