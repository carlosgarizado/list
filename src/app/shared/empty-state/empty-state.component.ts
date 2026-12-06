import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonText } from '@ionic/angular';

import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-empty-state',
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonText, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss',
})
export class EmptyStateComponent {
  title = input.required<string>();
  description = input.required<string>();
}