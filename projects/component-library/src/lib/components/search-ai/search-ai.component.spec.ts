import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchAiComponent } from './search-ai.component';

describe('SearchComponent', () => {
  let component: SearchAiComponent;
  let fixture: ComponentFixture<SearchAiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchAiComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
