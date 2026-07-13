import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecificAnimes } from './specific-animes';

describe('SpecificAnimes', () => {
  let component: SpecificAnimes;
  let fixture: ComponentFixture<SpecificAnimes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpecificAnimes],
    }).compileComponents();

    fixture = TestBed.createComponent(SpecificAnimes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
