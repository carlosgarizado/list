import type { Category } from '../../../core/models/list.models';
import type { IconName } from '../../../shared/icon/icon.component';

export function getCategoryIcon(category: Category | null): IconName {
  if (!category) return 'layers';
  if (category.id === 'personal') return 'person';
  if (category.id === 'study') return 'book';
  return 'briefcase';
}
