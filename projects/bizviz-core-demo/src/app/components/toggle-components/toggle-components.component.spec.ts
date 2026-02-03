import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleComponentsComponent } from './toggle-components.component';

describe('ToggleComponentsComponent', () => {
  let component: ToggleComponentsComponent;
  let fixture: ComponentFixture<ToggleComponentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ToggleComponentsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ToggleComponentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
