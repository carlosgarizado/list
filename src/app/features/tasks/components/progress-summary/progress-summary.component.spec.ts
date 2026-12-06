import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IonProgressBar } from '@ionic/angular';

import { ProgressSummaryComponent } from './progress-summary.component';

describe('ProgressSummaryComponent', () => {
  let component: ProgressSummaryComponent;
  let fixture: ComponentFixture<ProgressSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressSummaryComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProgressSummaryComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('completed', 2);
    fixture.componentRef.setInput('total', 5);
  });

  it('should create the component', () => {
    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('should calculate the completion percentage', () => {
    fixture.detectChanges();

    expect(component.percentage()).toBe(40);
  });

  it('should round the completion percentage', () => {
    fixture.componentRef.setInput('completed', 2);
    fixture.componentRef.setInput('total', 3);
    fixture.detectChanges();

    expect(component.percentage()).toBe(67);
  });

  it('should return zero when there are no tasks', () => {
    fixture.componentRef.setInput('completed', 0);
    fixture.componentRef.setInput('total', 0);
    fixture.detectChanges();

    expect(component.percentage()).toBe(0);
  });

  it('should return 100 when all tasks are completed', () => {
    fixture.componentRef.setInput('completed', 5);
    fixture.detectChanges();

    expect(component.percentage()).toBe(100);
  });

  it('should display the completed tasks and percentage', () => {
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('2 de 5 completadas');
    expect(host.textContent).toContain('40%');
  });

  it('should update the progress bar when inputs change', () => {
    fixture.detectChanges();

    const progress: IonProgressBar = fixture.debugElement
      .query(By.directive(IonProgressBar)).componentInstance;

    expect(progress.value).toBe(0.4);

    fixture.componentRef.setInput('completed', 0);
    fixture.componentRef.setInput('total', 0);
    fixture.detectChanges();

    expect(progress.value).toBe(0);
  });
});