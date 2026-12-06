import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IonBadge } from '@ionic/angular';

import { Category } from '../../../../core/models/list.models';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { getCategoryIcon } from '../../utils/category-icon';

@Component({
  selector: 'app-category-badge',
  imports: [IonBadge, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './category-badge.component.html',
  styleUrl: './category-badge.component.scss'
})
export class CategoryBadgeComponent {
  category = input<Category | null>(null);
  categoryIcon = computed(() => getCategoryIcon(this.category()));
}