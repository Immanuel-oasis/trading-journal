import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  imports: [CommonModule],
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.css',
})
export class ProgressBar {
  @Input() value: number = 0;
  @Input() height:number = 6;
  @Input() color:string = ''

  get val():number {
    return this.value % 100;
  }
}
