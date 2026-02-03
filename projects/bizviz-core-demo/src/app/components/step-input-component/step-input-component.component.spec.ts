import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepInputComponentComponent } from './step-input-component.component';

describe('StepInputComponentComponent', () => {
  let component: StepInputComponentComponent;
  let fixture: ComponentFixture<StepInputComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StepInputComponentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StepInputComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
