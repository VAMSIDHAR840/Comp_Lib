import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TobBarComponentComponent } from './tob-bar-component.component';

describe('TobBarComponentComponent', () => {
  let component: TobBarComponentComponent;
  let fixture: ComponentFixture<TobBarComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TobBarComponentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TobBarComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
