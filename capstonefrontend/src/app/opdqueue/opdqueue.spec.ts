import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Opdqueue } from './opdqueue';

describe('Opdqueue', () => {
  let component: Opdqueue;
  let fixture: ComponentFixture<Opdqueue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Opdqueue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Opdqueue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
