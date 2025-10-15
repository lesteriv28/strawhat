import { TestBed } from '@angular/core/testing';

import { Docklogs } from './docklogs';

describe('Docklogs', () => {
  let service: Docklogs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Docklogs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
