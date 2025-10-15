import { TestBed } from '@angular/core/testing';

import { Ports } from './ports';

describe('Ports', () => {
  let service: Ports;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ports);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
