import { TestBed } from '@angular/core/testing';

import { CountriesAndStatesService } from './countries-and-states.service';

describe('CountriesAndStatesService', () => {
  let service: CountriesAndStatesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CountriesAndStatesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
