import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputfieldDropdownComponentComponent } from './inputfield-dropdown-component.component';

describe('InputfieldDropdownComponentComponent', () => {
  let component: InputfieldDropdownComponentComponent;
  let fixture: ComponentFixture<InputfieldDropdownComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InputfieldDropdownComponentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InputfieldDropdownComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
