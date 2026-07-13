import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalcButton } from './calc-button';

describe('CalcButton', () => {
  let component: CalcButton;
  let fixture: ComponentFixture<CalcButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcButton],
    }).compileComponents();

    fixture = TestBed.createComponent(CalcButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
