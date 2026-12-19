import { afterNextRender, DestroyRef, Directive, ElementRef, inject, Injectable, input } from '@angular/core';

type MotionMode = 'reveal' | 'ambient';

@Injectable({ providedIn: 'root' })
class MotionObserver {
  private observer?: IntersectionObserver;
  private readonly targets = new Map<Element, MotionMode>();

  observe(element: HTMLElement, mode: MotionMode): void {
    const view = element.ownerDocument.defaultView;
    if (!view || typeof IntersectionObserver === 'undefined' || view.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target;
        const mode = this.targets.get(target);
        if (!mode) continue;

        if (mode === 'ambient') {
          target.classList.toggle('motion-in-view', entry.isIntersecting);
        } else if (entry.isIntersecting) {
          const wasWaiting = target.classList.contains('motion-waiting');
          target.classList.remove('motion-waiting');
          target.classList.add(wasWaiting ? 'motion-enter' : 'motion-arrive');
          this.unobserve(target);
        } else {
          target.classList.add('motion-waiting');
        }
      }
    }, { rootMargin: '0px 0px -12px 0px', threshold: .08 });

    this.targets.set(element, mode);
    this.observer.observe(element);
  }

  unobserve(element: Element): void {
    this.observer?.unobserve(element);
    this.targets.delete(element);
  }
}

@Directive({ selector: '[appMotion]' })
export class Motion {
  readonly appMotion = input<MotionMode>('reveal');

  constructor() {
    const element = inject(ElementRef<HTMLElement>).nativeElement;
    const observer = inject(MotionObserver);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!destroyRef.destroyed) observer.observe(element, this.appMotion());
    });
    destroyRef.onDestroy(() => observer.unobserve(element));
  }
}
