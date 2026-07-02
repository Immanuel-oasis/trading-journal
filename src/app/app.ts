import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Sidebar } from './components/sidebar/sidebar';
import { IconService } from './services/icons.services';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('trading-journal');
  constructor(private iconService: IconService) { }


  ngOnInit(): void {
    this.iconService.registerIcons();
  }
}
