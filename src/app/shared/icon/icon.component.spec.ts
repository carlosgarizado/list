import { ComponentFixture, TestBed } from '@angular/core/testing';
import { addOutline, checkmarkOutline } from 'ionicons/icons';

import { IconComponent } from './icon.component';

describe('IconComponent', () => {
  let component: IconComponent;
  let fixture: ComponentFixture<IconComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(IconComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the check icon by default', () => {
    const icon = host.querySelector('ion-icon');

    expect(icon).not.toBeNull();
    expect(icon?.icon).toBe(checkmarkOutline);
  });

  it('should update the icon when the input changes', () => {
    fixture.componentRef.setInput('name', 'plus');
    fixture.detectChanges();

    const icon = host.querySelector('ion-icon');

    expect(icon).not.toBeNull();
    expect(icon?.icon).toBe(addOutline);

    fixture.componentRef.setInput('name', 'check');
    fixture.detectChanges();

    expect(icon?.icon).toBe(checkmarkOutline);
  });

  it('should hide decorative icons from screen readers', () => {
    expect(host.querySelector('ion-icon')?.getAttribute('aria-hidden'))
      .toBe('true');
  });
});