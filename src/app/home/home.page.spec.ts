import { ComponentFixture, TestBed } from '@angular/core/testing';

import { storageKey } from '../core/constants/list.constants';
import { HomePage } from './home.page';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let host: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem(storageKey);

    await TestBed.configureTestingModule({
      imports: [HomePage]
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    host = fixture.nativeElement;

    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem(storageKey);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the tasks view by default', () => {
    expect(component.activeTab()).toBe('tasks');
    expect(host.querySelector('app-tasks-view')).not.toBeNull();
    expect(host.querySelector('app-categories-view')).toBeNull();
    expect(host.querySelector('h1')?.textContent).toBe('Mis tareas');
  });

  it('should navigate to the categories view', () => {
    const tabs = host.querySelectorAll<HTMLElement>(
      'app-bottom-nav ion-tab-button'
    );

    tabs[1].click();
    fixture.detectChanges();

    expect(component.activeTab()).toBe('categories');
    expect(host.querySelector('app-categories-view')).not.toBeNull();
    expect(host.querySelector('app-tasks-view')).toBeNull();
    expect(host.querySelector('h1')?.textContent).toBe('Categorías');
  });

  it('should navigate back to the tasks view', () => {
    component.activeTab.set('categories');
    fixture.detectChanges();

    const tabs = host.querySelectorAll<HTMLElement>(
      'app-bottom-nav ion-tab-button'
    );

    tabs[0].click();
    fixture.detectChanges();

    expect(component.activeTab()).toBe('tasks');
    expect(host.querySelector('app-tasks-view')).not.toBeNull();
    expect(host.querySelector('app-categories-view')).toBeNull();
  });

  it('should open the task form when clicking the floating button', () => {
    host.querySelector('ion-fab-button')?.click();
    fixture.detectChanges();

    expect(component.tasksView()?.taskModalOpen()).toBe(true);
  });

  it('should hide the floating button in the categories view', () => {
    component.activeTab.set('categories');
    fixture.detectChanges();

    expect(host.querySelector('ion-fab-button')).toBeNull();
  });

  it('should display accessibility announcements', () => {
    component.announcement.set('Tarea guardada.');
    fixture.detectChanges();

    expect(host.querySelector('[role="status"]')?.textContent)
      .toContain('Tarea guardada.');
  });
});