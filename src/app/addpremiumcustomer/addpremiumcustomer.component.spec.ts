import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddpremiumcustomerComponent } from './addpremiumcustomer.component';

describe('AddpremiumcustomerComponent', () => {
  let component: AddpremiumcustomerComponent;
  let fixture: ComponentFixture<AddpremiumcustomerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddpremiumcustomerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddpremiumcustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
