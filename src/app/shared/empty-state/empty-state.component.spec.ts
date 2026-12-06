import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmptyStateComponent } from './empty-state.component';

describe('EmptyStateComponent', () => {
  let component: EmptyStateComponent;
  let fixture: ComponentFixture<EmptyStateComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmptyStateComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EmptyStateComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;

    fixture.componentRef.setInput('title', 'No hay tareas');
    fixture.componentRef.setInput('description', 'Agrega tu primera tarea.');

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title', () => {
    expect(host.querySelector('ion-card-title')?.textContent?.trim())
      .toBe('No hay tareas');
  });

  it('should display the description', () => {
    expect(host.querySelector('.description')?.textContent?.trim())
      .toBe('Agrega tu primera tarea.');
  });

  it('should update the content when inputs change', () => {
    fixture.componentRef.setInput('title', 'No hay categorías');
    fixture.componentRef.setInput('description', 'Crea una categoría.');

    fixture.detectChanges();

    expect(host.querySelector('ion-card-title')?.textContent?.trim())
      .toBe('No hay categorías');

    expect(host.querySelector('.description')?.textContent?.trim())
      .toBe('Crea una categoría.');
  });
});