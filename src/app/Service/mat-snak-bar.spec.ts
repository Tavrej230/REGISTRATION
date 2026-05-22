import { TestBed } from '@angular/core/testing';

import { MatSnakBar } from './mat-snak-bar';

describe('MatSnakBar', () => {
  let service: MatSnakBar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MatSnakBar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
