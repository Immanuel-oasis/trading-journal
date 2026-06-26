import { Component } from '@angular/core';
import { MetricsCard } from '../../components/dashboard/metrics-card/metrics-card';
import { InsightsCard } from '../../components/dashboard/insights-card/insights-card';
import { Button } from '../../components/dashboard/button/button';
import { TradeItem } from '../../components/dashboard/trade-item/trade-item';
import { FocusSymbolCard } from '../../components/dashboard/focus-symbol-card/focus-symbol-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [MetricsCard, InsightsCard, Button, TradeItem, FocusSymbolCard, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
