
import { Component } from '@angular/core';

type Page = 'welcome' | 'choice' | 'home' | 'city';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentPage: Page = 'welcome';

  navigateTo(page: Page): void {
    this.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  confirmedPage: 'home' | 'city' | null = null;

  confirmChoice(page: 'home' | 'city'): void {
    this.confirmedPage = page;
  }

  closeConfirmation(): void {
    this.confirmedPage = null;
  }
}
