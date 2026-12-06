import { ComponentFixture, TestBed } from '@angular/core/testing';
import { storageKey } from '../../../../core/constants/list.constants';
import { TaskStore } from '../../../../core/services/task-store.service';
import { CategoriesViewComponent } from './categories-view.component';

describe('CategoriesViewComponent', () => {
  let component: CategoriesViewComponent;
  let fixture: ComponentFixture<CategoriesViewComponent>;
  let store: TaskStore;

  beforeEach(async () => {
    localStorage.removeItem(storageKey);

    await TestBed.configureTestingModule({
      imports: [CategoriesViewComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoriesViewComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(TaskStore);
  });

  afterEach(() => {
    localStorage.removeItem(storageKey);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should open the form to create a category', () => {
    component.openCategoryForm();

    expect(component.categoryModalOpen()).toBe(true);
    expect(component.editedCategory()).toBeNull();
    expect(component.deletionPending()).toBe(false);
    expect(component.formError()).toBe('');
  });

  it('should open the form to edit a category', () => {
    const category = store.categories()[0];

    component.openCategoryForm(category);

    expect(component.categoryModalOpen()).toBe(true);
    expect(component.editedCategory()).toEqual(category);
  });

  it('should save a category and close the form', () => {
    component.openCategoryForm();

    component.saveCategory({
      name: 'Proyectos',
      color: 'blue'
    });

    expect(store.categories()).toHaveLength(4);
    expect(component.categoryModalOpen()).toBe(false);
  });

  it('should keep the form open when the category name already exists', () => {
    component.openCategoryForm();

    component.saveCategory({
      name: 'Trabajo',
      color: 'blue'
    });

    expect(component.categoryModalOpen()).toBe(true);
    expect(component.formError()).toContain('Ya existe');
    expect(store.categories()).toHaveLength(3);
  });

  it('should edit an existing category', () => {
    const category = store.categories()[0];

    component.openCategoryForm(category);

    component.saveCategory({
      name: 'Proyectos',
      color: 'blue'
    });

    expect(store.categoryMap().get(category.id)).toMatchObject({
      name: 'Proyectos',
      color: 'blue'
    });

    expect(component.categoryModalOpen()).toBe(false);
  });

  it('should delete the selected category and close the form', () => {
    const category = store.categories()[0];

    component.openCategoryForm(category);
    component.confirmCategoryDeletion();

    expect(store.categories()).toHaveLength(2);
    expect(store.categoryMap().has(category.id)).toBe(false);
    expect(component.categoryModalOpen()).toBe(false);
  });

  it('should not delete a category when none is selected', () => {
    component.openCategoryForm();
    component.confirmCategoryDeletion();

    expect(store.categories()).toHaveLength(3);
  });

  it('should display the selected category in the deletion description', () => {
    const category = store.categories()[0];

    component.openCategoryForm(category);

    expect(component.deletionDescription()).toContain(category.name);
  });

  it('should return an empty deletion description when no category is selected', () => {
    component.openCategoryForm();

    expect(component.deletionDescription()).toBe('');
  });
});