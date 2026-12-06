import { ComponentFixture, TestBed } from '@angular/core/testing';
import { categoryNameMaxLength } from '../../../../core/constants/list.constants';
import { CategoryFormComponent } from './category-form.component';

describe('CategoryFormComponent', () => {
  let component: CategoryFormComponent;
  let fixture: ComponentFixture<CategoryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryFormComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryFormComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the component', () => {
    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should initialize the form with default values', () => {
    fixture.detectChanges();

    expect(component.categoryForm.getRawValue()).toEqual({
      name: '',
      color: 'purple'
    });
  });

  it('should load the selected category into the form', () => {
    fixture.componentRef.setInput('category', {
      id: 'work',
      name: 'Trabajo',
      color: 'blue'
    });

    fixture.detectChanges();

    expect(component.categoryForm.getRawValue()).toEqual({
      name: 'Trabajo',
      color: 'blue'
    });
  });

  it('should emit the category when the form is valid', () => {
    fixture.detectChanges();

    const saved = vi.spyOn(component.saved, 'emit');

    component.categoryForm.setValue({
      name: 'Proyectos',
      color: 'blue'
    });

    component.submitCategory();

    expect(saved).toHaveBeenCalledWith({
      name: 'Proyectos',
      color: 'blue'
    });
  });

  it('should trim the category name before saving', () => {
    fixture.detectChanges();

    const saved = vi.spyOn(component.saved, 'emit');

    component.categoryForm.setValue({
      name: '  Proyectos  ',
      color: 'blue'
    });

    component.submitCategory();

    expect(saved).toHaveBeenCalledWith({
      name: 'Proyectos',
      color: 'blue'
    });
  });

  it('should reject an empty category name', () => {
    fixture.detectChanges();

    const saved = vi.spyOn(component.saved, 'emit');

    component.categoryForm.controls.name.setValue('');
    component.submitCategory();

    expect(component.categoryForm.invalid).toBe(true);
    expect(saved).not.toHaveBeenCalled();
    expect(component.categoryForm.controls.name.touched).toBe(true);
  });

  it('should reject a category name containing only spaces', () => {
    fixture.detectChanges();

    const saved = vi.spyOn(component.saved, 'emit');

    component.categoryForm.controls.name.setValue('   ');
    component.submitCategory();

    expect(component.categoryForm.invalid).toBe(true);
    expect(saved).not.toHaveBeenCalled();
  });

  it('should reject a category name exceeding the maximum length', () => {
    fixture.detectChanges();

    const saved = vi.spyOn(component.saved, 'emit');

    component.categoryForm.controls.name.setValue(
      'a'.repeat(categoryNameMaxLength + 1)
    );

    component.submitCategory();

    expect(component.categoryForm.invalid).toBe(true);
    expect(saved).not.toHaveBeenCalled();
  });
});