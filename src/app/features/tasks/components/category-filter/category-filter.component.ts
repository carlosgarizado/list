import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IonSegment, IonSegmentButton, IonLabel } from '@ionic/angular';

import type { Category } from '../../../../core/models/list.models';

@Component({
  selector: 'app-category-filter',
  imports: [IonSegment, IonSegmentButton, IonLabel],
  templateUrl: './category-filter.component.html',
  styleUrl: './category-filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryFilterComponent {
  categories = input.required<Category[]>();
  selectedCategoryId = input('all');
  categorySelected = output<string>();

  selectCategory(event: CustomEvent<{ value?: string | number }>): void {
    const categoryId = event.detail.value;

    if (typeof categoryId === 'string') {
      this.categorySelected.emit(categoryId);
    }
  }
}