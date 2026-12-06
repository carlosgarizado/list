import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IonItem, IonCheckbox, IonLabel, IonText, IonButton } from '@ionic/angular';

import type { Category, Task } from '../../../../core/models/list.models';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { CategoryBadgeComponent } from '../../../categories/components/category-badge/category-badge.component';

@Component({
  selector: 'app-task-card',
  imports: [IonItem, IonCheckbox, IonLabel, IonText, IonButton, CategoryBadgeComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
})
export class TaskCardComponent {
  task = input.required<Task>();
  category = input<Category | null>(null);
  taskToggled = output<string>();
  taskDeleted = output<Task>();
}