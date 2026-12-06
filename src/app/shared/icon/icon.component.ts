import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import {
  addOutline,
  bookOutline,
  briefcaseOutline,
  checkmarkOutline,
  chevronDownOutline,
  closeOutline,
  ellipsisHorizontal,
  layersOutline,
  listOutline,
  personOutline,
  sparklesOutline,
  trashOutline
} from 'ionicons/icons';

const icons = {
  check: checkmarkOutline,
  plus: addOutline,
  close: closeOutline,
  briefcase: briefcaseOutline,
  person: personOutline,
  book: bookOutline,
  layers: layersOutline,
  trash: trashOutline,
  more: ellipsisHorizontal,
  chevron: chevronDownOutline,
  spark: sparklesOutline,
  list: listOutline
};

export type IconName = keyof typeof icons;

@Component({
  selector: 'app-icon',
  imports: [IonIcon],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconComponent {
  name = input<IconName>('check');
  icons = icons;
}