import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabBarComponentComponent } from './tab-bar-component.component';

describe('TabBarComponentComponent', () => {
  let component: TabBarComponentComponent;
  let fixture: ComponentFixture<TabBarComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TabBarComponentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TabBarComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
