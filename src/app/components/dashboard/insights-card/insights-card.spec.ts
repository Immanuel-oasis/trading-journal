import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsightsCard } from './insights-card';

describe('InsightsCard', () => {
  let component: InsightsCard;
  let fixture: ComponentFixture<InsightsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsightsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(InsightsCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
