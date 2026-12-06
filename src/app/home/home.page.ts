import { ChangeDetectionStrategy, Component, inject, signal, viewChild } from '@angular/core';
import {
  IonContent,
  IonFooter,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonNote,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonButton,
  IonFab,
  IonFabButton,
} from '@ionic/angular';

import type { AppTab } from '../core/models/list.models';
import { TaskStore } from '../core/services/task-store.service';
import { CategoriesViewComponent } from '../features/categories/components/categories-view/categories-view.component';
import { TasksViewComponent } from '../features/tasks/components/tasks-view/tasks-view.component';
import { BottomNavComponent } from '../shared/bottom-nav/bottom-nav.component';
import { IconComponent } from '../shared/icon/icon.component';

@Component({
  selector: 'app-home',
  imports: [
    IonFab,
    IonFabButton,
    IonContent,
    IonFooter,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonNote,
    IonText,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent,
    IonButton,
    CategoriesViewComponent,
    TasksViewComponent,
    BottomNavComponent,
    IconComponent,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  tasksView = viewChild(TasksViewComponent);
  activeTab = signal<AppTab>('tasks');
  announcement = signal('');

  constructor(public store: TaskStore) {}
}