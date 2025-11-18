import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Wardmanagement } from './wardmanagement';

describe('Wardmanagement', () => {
  let component: Wardmanagement;
  let fixture: ComponentFixture<Wardmanagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Wardmanagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Wardmanagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
