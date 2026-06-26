import { Component } from '@angular/core';
import { ProgressBar } from '../../progress-bar/progress-bar';


@Component({
  selector: 'app-insights-card',
  imports: [ProgressBar],
  templateUrl: './insights-card.html',
  styleUrl: './insights-card.css',
  host: {class: ''}
})
export class InsightsCard {}
