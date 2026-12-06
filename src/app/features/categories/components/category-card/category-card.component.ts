import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { IonItem, IonThumbnail, IonLabel, IonText, IonNote, IonButton } from '@ionic/angular';

import type { Category } from '../../../../core/models/list.models';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { getCategoryIcon } from '../../utils/category-icon';

@Component({
  selector: 'app-category-card',
  imports: [
    IonItem,
    IonThumbnail,
    IonLabel,
    IonText,
    IonNote,
    IonButton,
    IconComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './category-card.component.html',
  styleUrl: './category-card.component.scss'
})
export class CategoryCardComponent {
  category = input.required<Category>();
  taskCount = input(0);
  categoryEdited = output<Category>();
  categoryIcon = computed(() => getCategoryIcon(this.category()));
}