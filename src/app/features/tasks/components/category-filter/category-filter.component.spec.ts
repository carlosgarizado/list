import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IonSegment } from '@ionic/angular';

import type { Category } from '../../../../core/models/list.models';
import { CategoryFilterComponent } from './category-filter.component';

describe('CategoryFilterComponent', () => {
  let component: CategoryFilterComponent;
  let fixture: ComponentFixture<CategoryFilterComponent>;

  const categories: Category[] = [
    { id: 'work', name: 'Trabajo', color: 'purple' },
    { id: 'personal', name: 'Personal', color: 'orange' }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryFilterComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryFilterComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('categories', categories);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the component', () => {
    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should select all categories by default', () => {
    fixture.detectChanges();

    expect(component.selectedCategoryId()).toBe('all');
  });

  it('should display the available categories', () => {
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Todas');
    expect(host.textContent).toContain('Trabajo');
    expect(host.textContent).toContain('Personal');
    expect(host.textContent).toContain('Sin categoría');
  });

  it('should bind the selected category to the segment', () => {
    fixture.componentRef.setInput('selectedCategoryId', 'work');
    fixture.detectChanges();

    const segment: IonSegment = fixture.debugElement
      .query(By.directive(IonSegment)).componentInstance;

    expect(segment.value).toBe('work');
  });

  it('should emit the selected category', () => {
    const selected = vi.spyOn(component.categorySelected, 'emit');

    fixture.detectChanges();

    const segment = fixture.debugElement.query(By.directive(IonSegment));

    segment.nativeElement.dispatchEvent(
      new CustomEvent('ionChange', {
        detail: { value: 'personal' },
        bubbles: true
      })
    );

    expect(selected).toHaveBeenCalledWith('personal');
  });

  it('should ignore an event without a value', () => {
    const selected = vi.spyOn(component.categorySelected, 'emit');

    component.selectCategory(
      new CustomEvent('ionChange', { detail: {} })
    );

    expect(selected).not.toHaveBeenCalled();
  });

  it('should ignore a numeric category value', () => {
    const selected = vi.spyOn(component.categorySelected, 'emit');

    component.selectCategory(
      new CustomEvent('ionChange', {
        detail: { value: 123 }
      })
    );

    expect(selected).not.toHaveBeenCalled();
  });
});