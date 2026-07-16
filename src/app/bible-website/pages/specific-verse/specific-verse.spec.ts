import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecificVerse } from './specific-verse';

describe('SpecificVerse', () => {
  let component: SpecificVerse;
  let fixture: ComponentFixture<SpecificVerse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpecificVerse],
    }).compileComponents();

    fixture = TestBed.createComponent(SpecificVerse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
