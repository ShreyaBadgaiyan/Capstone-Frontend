import { TestBed } from '@angular/core/testing';

import { Opdqueue } from './opdqueue';

describe('Opdqueue', () => {
  let service: Opdqueue;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Opdqueue);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
