import { afterNextRender, Component, DestroyRef, effect, ElementRef, inject, Injectable, input, signal } from '@angular/core';
import { Locale } from './locale';
import type { Project } from './portfolio-content';

@Injectable({ providedIn: 'root' })
class ProjectImageLoader {
  private observer?: IntersectionObserver;
  private sizeObserver?: ResizeObserver;
  private readonly pending = new Map<Element, () => void>();

  observe(element: HTMLElement, load: () => void): void {
    if (typeof IntersectionObserver === 'undefined') {
      load();
      return;
    }

    this.observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const load = this.pending.get(entry.target);
        if (!load) continue;
        if (this.sizeObserver && (!entry.boundingClientRect.width || !entry.boundingClientRect.height)) {
          this.observer?.unobserve(entry.target);
          this.sizeObserver.observe(entry.target);
          continue;
        }
        this.unobserve(entry.target);
        load();
      }
    }, { rootMargin: '260px 0px' });

    this.pending.set(element, load);

    if (typeof ResizeObserver === 'undefined') {
      this.observer.observe(element);
      return;
    }

    // The first layout can briefly report a zero-sized cover on mobile.
    this.sizeObserver ??= new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (!entry.contentRect.width || !entry.contentRect.height) continue;
        this.sizeObserver?.unobserve(entry.target);
        if (this.pending.has(entry.target)) this.observer?.observe(entry.target);
      }
    });
    this.sizeObserver.observe(element);
  }

  unobserve(element: Element): void {
    this.observer?.unobserve(element);
    this.sizeObserver?.unobserve(element);
    this.pending.delete(element);
  }
}

@Component({
  selector: 'app-project-art',
  templateUrl: './project-art.html',
  styleUrls: ['./project-art.css', './project-phones.css'],
})
export class ProjectArt {
  readonly project = input.required<Project>();
  readonly composeCover = input(false);
  readonly eager = input(false);
  protected readonly shouldLoad = signal(false);
  protected readonly locale = inject(Locale);

  constructor() {
    const element: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;
    const loader = inject(ProjectImageLoader);
    const destroyRef = inject(DestroyRef);

    effect(() => {
      if (this.eager()) {
        this.shouldLoad.set(true);
        loader.unobserve(element);
      }
    });

    afterNextRender(() => {
      if (!destroyRef.destroyed && !this.shouldLoad()) loader.observe(element, () => this.shouldLoad.set(true));
    });
    destroyRef.onDestroy(() => loader.unobserve(element));
  }
}
