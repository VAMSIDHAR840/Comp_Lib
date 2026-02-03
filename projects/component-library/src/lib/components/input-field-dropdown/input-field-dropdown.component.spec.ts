import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputFieldDropdownComponent } from './input-field-dropdown.component';

describe('InputFieldDropdownComponent', () => {
  let component: InputFieldDropdownComponent;
  let fixture: ComponentFixture<InputFieldDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InputFieldDropdownComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InputFieldDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
