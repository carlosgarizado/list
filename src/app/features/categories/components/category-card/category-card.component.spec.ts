import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Category } from '../../../../core/models/list.models';
import { CategoryCardComponent } from './category-card.component';

describe('CategoryCardComponent', () => {
  let component: CategoryCardComponent;
  let fixture: ComponentFixture<CategoryCardComponent>;
  let host: HTMLElement;

  const category: Category = {
    id: 'work',
    name: 'Trabajo',
    color: 'purple'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryCardComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;

    fixture.componentRef.setInput('category', category);
  });

  it('should create the component', () => {
    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should display the category name', () => {
    fixture.detectChanges();

    expect(host.textContent).toContain('Trabajo');
  });

  it('should display zero tasks by default', () => {
    fixture.detectChanges();

    expect(host.textContent).toContain('0 tareas');
  });

  it('should display the singular task count', () => {
    fixture.componentRef.setInput('taskCount', 1);
    fixture.detectChanges();

    expect(host.textContent).toContain('1 tarea');
  });

  it('should display the plural task count', () => {
    fixture.componentRef.setInput('taskCount', 3);
    fixture.detectChanges();

    expect(host.textContent).toContain('3 tareas');
  });

  it('should emit the selected category when editing', () => {
    const edited = vi.spyOn(component.categoryEdited, 'emit');

    fixture.detectChanges();

    host.querySelector('ion-button')?.click();

    expect(edited).toHaveBeenCalledWith(category);
  });
});