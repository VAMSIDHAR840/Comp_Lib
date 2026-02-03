import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChipComponentComponent } from './chip-component.component';

describe('ChipComponentComponent', () => {
  let component: ChipComponentComponent;
  let fixture: ComponentFixture<ChipComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChipComponentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChipComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
