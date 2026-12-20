import { ViewportScroller } from '@angular/common';
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { contactUrl } from './landing-content';
import { Locale, type Text } from './locale';
import { Motion } from './motion';

interface NavLink {
  path: string;
  fragment?: string;
  label: Text;
}

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, Motion],
  templateUrl: './app.html',
  styleUrls: ['./app.css', './site-header.css', './site-footer.css'],
})
export class App {
  protected readonly locale = inject(Locale);
  protected readonly contactUrl = contactUrl;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
  protected readonly headerScrolled = signal(false);
  protected readonly links: readonly NavLink[] = [
    { path: '/', fragment: 'solutions', label: ['مجالات المشاريع', 'Project ideas'] },
    { path: '/projects', label: ['المشاريع', 'Projects'] },
    { path: '/', fragment: 'approach', label: ['آلية عملنا', 'Our approach'] },
  ];

  private readonly header = viewChild.required<ElementRef<HTMLElement>>('header');
  private readonly viewportScroller = inject(ViewportScroller);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const header = this.header().nativeElement;
      const view = header.ownerDocument.defaultView;
      if (!view) return;

      const updateHeader = () => this.headerScrolled.set(view.scrollY > 8);
      updateHeader();
      view.addEventListener('scroll', updateHeader, { passive: true });
      this.viewportScroller.setOffset(() => [0, header.offsetHeight]);

      destroyRef.onDestroy(() => {
        view.removeEventListener('scroll', updateHeader);
        this.viewportScroller.setOffset([0, 0]);
      });
    });
  }

  protected openMenu(drawer: HTMLDialogElement): void {
    drawer.showModal();
    this.menuOpen.set(true);
  }

  protected skipToMain(event: MouseEvent): void {
    event.preventDefault();
    this.viewportScroller.scrollToAnchor('main');
  }
}
