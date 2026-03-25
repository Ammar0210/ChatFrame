import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private sanitizer = inject(DomSanitizer);

  readonly chatUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl('https://chatgpt.com');

  readonly showFallback = signal(false);

  toggleView(): void {
    this.showFallback.update(v => !v);
  }

  openInNewTab(): void {
    window.open('https://chatgpt.com', '_blank', 'noopener,noreferrer');
  }
}
