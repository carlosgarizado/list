import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IonCard, IonCardContent, IonGrid, IonRow, IonCol, IonText, IonNote, IonProgressBar } from '@ionic/angular';

import { IconComponent } from '../../../../shared/icon/icon.component';

@Component({
  selector: 'app-progress-summary',
  imports: [IonCard, IonCardContent, IonGrid, IonRow, IonCol, IonText, IonNote, IonProgressBar, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress-summary.component.html',
  styleUrl: './progress-summary.component.scss',
})
export class ProgressSummaryComponent {
  completed = input.required<number>();
  total = input.required<number>();

  percentage = computed(() => {
    const total = this.total();

    if (total === 0) {
      return 0;
    }

    return Math.round((this.completed() / total) * 100);
  });
}