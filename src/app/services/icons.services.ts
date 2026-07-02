import { Injectable, Inject } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class IconService {
  constructor(
    @Inject(MatIconRegistry) private matIconRegistry: MatIconRegistry,
    @Inject(DomSanitizer) private domSanitizer: DomSanitizer
  ) { }

  registerIcons(): void {
    this.matIconRegistry.addSvgIcon(
      'up_arrow',
      this.domSanitizer.bypassSecurityTrustResourceUrl('/up_arrow.svg')
    );
    this.matIconRegistry.addSvgIcon(
      'down_arrow',
      this.domSanitizer.bypassSecurityTrustResourceUrl('/up_arrow.svg')
    );
  }
}