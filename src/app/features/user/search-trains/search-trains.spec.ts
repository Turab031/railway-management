import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchTrains } from './search-trains';

describe('SearchTrains', () => {
  let component: SearchTrains;
  let fixture: ComponentFixture<SearchTrains>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchTrains],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchTrains);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
