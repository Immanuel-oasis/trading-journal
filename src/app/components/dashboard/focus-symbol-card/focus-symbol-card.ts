import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

interface SymbolItem {
  name: string;
  percentage: number;
}

@Component({
  selector: 'app-focus-symbol-card',
  imports: [CommonModule],
  templateUrl: './focus-symbol-card.html',
  styleUrl: './focus-symbol-card.css',
})
export class FocusSymbolCard {
  @Input() symbolList: SymbolItem[] = [{
    "name": "EURUSD",
    "percentage": 0.12
  },
  {
    "name": "XAUUSD",
    "percentage": -0.45
  }]

  isProfitColor(index: number): string {
    if (this.symbolList[index]['percentage'] > 0) {
      return 'text-profit';
    }return 'text-loss'
  }

}
