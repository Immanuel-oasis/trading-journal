import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FocusSymbolCard } from './focus-symbol-card';

describe('FocusSymbolCard', () => {
  let component: FocusSymbolCard;
  let fixture: ComponentFixture<FocusSymbolCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FocusSymbolCard],
    }).compileComponents();

    fixture = TestBed.createComponent(FocusSymbolCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
