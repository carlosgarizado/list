import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IonTabBar, IonTabButton, IonLabel } from '@ionic/angular';

import type { AppTab } from '../../core/models/list.models';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-bottom-nav',
  imports: [IonTabBar, IonTabButton, IonLabel, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bottom-nav.component.html',
  styleUrl: './bottom-nav.component.scss',
})
export class BottomNavComponent {
  activeTab = input.required<AppTab>();
  tabSelected = output<AppTab>();
}
