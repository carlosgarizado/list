import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmationDialogComponent } from './confirmation-dialog.component';

describe('ConfirmationDialogComponent', () => {
  let component: ConfirmationDialogComponent;
  let fixture: ComponentFixture<ConfirmationDialogComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmationDialogComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmationDialogComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;

    fixture.componentRef.setInput('headingId', 'delete-title');
    fixture.componentRef.setInput('title', 'Eliminar tarea');
    fixture.componentRef.setInput('description', 'La tarea se eliminará.');
    fixture.componentRef.setInput('confirmLabel', 'Eliminar');

    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title and description', () => {
    expect(host.querySelector('ion-title')?.textContent)
      .toContain('Eliminar tarea');

    expect(host.querySelector('.confirmation-copy')?.textContent)
      .toContain('La tarea se eliminará.');
  });

  it('should set the heading id', () => {
    expect(host.querySelector('ion-title')?.id).toBe('delete-title');
  });

  it('should emit the confirmation event when confirmed', () => {
    const confirmed = vi.spyOn(component.confirmed, 'emit');

    expect(confirmed).not.toHaveBeenCalled();

    host.querySelector<HTMLElement>('.danger-button')?.click();

    expect(confirmed).toHaveBeenCalledOnce();
  });

  it('should emit the cancellation event when cancelled', () => {
    const cancelled = vi.spyOn(component.cancelled, 'emit');
    const confirmed = vi.spyOn(component.confirmed, 'emit');

    host.querySelector<HTMLElement>('.cancel-button')?.click();

    expect(cancelled).toHaveBeenCalledOnce();
    expect(confirmed).not.toHaveBeenCalled();
  });

  it('should display the default cancel label', () => {
    expect(host.querySelector('.cancel-button')?.textContent)
      .toContain('Cancelar');
  });

  it('should display the error message when provided', () => {
    fixture.componentRef.setInput(
      'errorMessage',
      'No se pudo eliminar la tarea.'
    );

    fixture.detectChanges();

    expect(host.querySelector('.form-error')?.textContent)
      .toContain('No se pudo eliminar la tarea.');
  });

  it('should not display an error when there is no message', () => {
    expect(host.querySelector('.form-error')).toBeNull();
  });
});