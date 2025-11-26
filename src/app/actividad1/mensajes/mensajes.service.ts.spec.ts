import { TestBed } from '@angular/core/testing';

import { MensajesServiceTs } from './mensajes.service.ts';

describe('MensajesServiceTs', () => {
  let service: MensajesServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MensajesServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
