import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { contactUrl, whatsappContacts } from './landing-content';
import { Locale, type Text } from './locale';

interface NavLink {
  path: string;
  fragment?: string;
  label: Text;
}

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css', './site-footer.css'],
})
export class App {
  protected readonly locale = inject(Locale);
  protected readonly contactUrl = contactUrl;
  protected readonly whatsappContacts = whatsappContacts;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
  protected readonly links: readonly NavLink[] = [
    { path: '/', fragment: 'solutions', label: ['مجالات المشاريع', 'Project ideas'] },
    { path: '/projects', label: ['المشاريع', 'Projects'] },
    { path: '/', fragment: 'approach', label: ['آلية عملنا', 'Our approach'] },
  ];

  protected openMenu(drawer: HTMLDialogElement): void {
    drawer.showModal();
    this.menuOpen.set(true);
  }

  protected skipToMain(event: MouseEvent, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  }
}
