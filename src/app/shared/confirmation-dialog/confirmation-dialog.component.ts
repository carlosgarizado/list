import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonText } from '@ionic/angular';

import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-confirmation-dialog',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonText, IconComponent],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmationDialogComponent {
  headingId = input.required<string>();
  title = input.required<string>();
  description = input.required<string>();
  confirmLabel = input.required<string>();
  cancelLabel = input('Cancelar');
  errorMessage = input('');

  confirmed = output<void>();
  cancelled = output<void>();
}
