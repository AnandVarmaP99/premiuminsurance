import { TestBed } from '@angular/core/testing';

import { PremiumdetserviceService } from './premiumdetservice.service';

describe('PremiumdetserviceService', () => {
  let service: PremiumdetserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PremiumdetserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
