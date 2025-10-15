import { TestBed } from '@angular/core/testing';

import { Ship } from './ship';

describe('Ship', () => {
  let service: Ship;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ship);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
