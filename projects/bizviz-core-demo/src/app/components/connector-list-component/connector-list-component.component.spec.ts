import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnectorListComponentComponent } from './connector-list-component.component';

describe('ConnectorListComponentComponent', () => {
  let component: ConnectorListComponentComponent;
  let fixture: ComponentFixture<ConnectorListComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConnectorListComponentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConnectorListComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
