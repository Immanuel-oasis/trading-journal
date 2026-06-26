import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradeItem } from './trade-item';

describe('TradeItem', () => {
  let component: TradeItem;
  let fixture: ComponentFixture<TradeItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradeItem],
    }).compileComponents();

    fixture = TestBed.createComponent(TradeItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
