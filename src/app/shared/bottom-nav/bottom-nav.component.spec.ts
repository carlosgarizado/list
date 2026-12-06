import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IonTabButton } from '@ionic/angular';

import { BottomNavComponent } from './bottom-nav.component';

describe('BottomNavComponent', () => {
  let component: BottomNavComponent;
  let fixture: ComponentFixture<BottomNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomNavComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(BottomNavComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('activeTab', 'tasks');
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should mark the tasks tab as selected', () => {
    const tabs = fixture.debugElement.queryAll(By.directive(IonTabButton));

    expect(tabs[0].componentInstance.selected).toBe(true);
    expect(tabs[1].componentInstance.selected).toBe(false);
  });

  it('should mark the categories tab as selected', () => {
    fixture.componentRef.setInput('activeTab', 'categories');
    fixture.detectChanges();

    const tabs = fixture.debugElement.queryAll(By.directive(IonTabButton));

    expect(tabs[0].componentInstance.selected).toBe(false);
    expect(tabs[1].componentInstance.selected).toBe(true);
  });

  it('should emit tasks when the tasks tab is clicked', () => {
    const selected = vi.spyOn(component.tabSelected, 'emit');
    const tabs = fixture.debugElement.queryAll(By.directive(IonTabButton));

    tabs[0].triggerEventHandler('click');

    expect(selected).toHaveBeenCalledWith('tasks');
  });

  it('should emit categories when the categories tab is clicked', () => {
    const selected = vi.spyOn(component.tabSelected, 'emit');
    const tabs = fixture.debugElement.queryAll(By.directive(IonTabButton));

    tabs[1].triggerEventHandler('click');

    expect(selected).toHaveBeenCalledWith('categories');
  });
});