import { CommonModule } from '@angular/common';
import { Component, input, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-metrics-card',
  imports: [CommonModule, MatIconModule],
  templateUrl: './metrics-card.html',
  styleUrl: './metrics-card.css',
  host: { class: 'flex-1 min-w-0' }
})
export class MetricsCard {
  @Input() title: string = '';
  @Input() value: string = '';
  @Input() metric: string = '';
  @Input() icon: string = '';
  @Input() variant: "default" | "P&L" | "Best" = 'default';
  @Input() category: 'default' | 'profit' | 'loss' = 'loss';

  variantClasses = {
    default: 'bg-white shadow-md border-1 border-[#EEECE8]',
    "P&L": 'bg-white shadow-md border-1 border-[#EEECE8]',
    Best: 'bg-[#FFFBF2] border-[#F0E6CD] border-1'
  }


  get computedClass(): string {
    if (this.variant === "P&L") {
      if (this.category === 'profit')
        return 'text-profit'
      else return 'text-loss'
    } return 'text-black'
  }

  get computedValClass(): string {
    if (this.variant === "P&L") {
      if (this.category === 'profit')
        return 'text-profit'
      else return 'text-loss'
    } return 'text-[#A0A0A0]'
  }
}
