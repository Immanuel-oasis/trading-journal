import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './button.html',
})
export class Button {
  @Input() customClass: string = '';
  @Input() defaultClass: string = 'py-[8px] px-[16px] rounded-full font-inter border-1 border-[#EEECE8]';
}
