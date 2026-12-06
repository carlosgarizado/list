import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoryBadgeComponent } from './category-badge.component';

describe('CategoryBadgeComponent', () => {
  let component: CategoryBadgeComponent;
  let fixture: ComponentFixture<CategoryBadgeComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryBadgeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryBadgeComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display an uncategorized badge', () => {
    fixture.detectChanges();

    expect(host.textContent).toContain('Sin categoría');
    expect(host.querySelector('.category-badge')?.getAttribute('data-color'))
      .toBe('neutral');
  });

  it('should display the category name and color', () => {
    fixture.componentRef.setInput('category', {
      id: 'personal',
      name: 'Familia',
      color: 'blue'
    });

    fixture.detectChanges();

    expect(host.textContent).toContain('Familia');
    expect(host.querySelector('.category-badge')?.getAttribute('data-color'))
      .toBe('blue');
  });

  it('should display the corresponding category icon', () => {
    fixture.componentRef.setInput('category', {
      id: 'personal',
      name: 'Familia',
      color: 'blue'
    });

    fixture.detectChanges();

    expect(component.categoryIcon()).toBe('person');
  });
});