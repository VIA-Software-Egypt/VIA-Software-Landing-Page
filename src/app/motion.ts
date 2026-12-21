import { afterNextRender, DestroyRef, Directive, ElementRef, inject, Injectable, input, type OnInit } from '@angular/core';

type MotionMode = 'intro' | 'section' | 'card' | 'ambient';

const entrances = {
  intro: { className: 'motion-intro', settleAfter: 1950 },
  section: { className: 'motion-section', settleAfter: 1550 },
  card: { className: 'motion-card', settleAfter: 1000 },
};

function revealsOnScroll(mode: MotionMode | undefined): boolean {
  return mode === 'section' || mode === 'card';
}

@Injectable({ providedIn: 'root' })
class MotionObserver {
  private readonly destroyRef = inject(DestroyRef);
  private observers?: { standard: IntersectionObserver; reveal: IntersectionObserver };
  private readonly targets = new Map<HTMLElement, MotionMode>();
  private readonly visiblePending = new Set<HTMLElement>();
  private readonly running = new Map<HTMLElement, ReturnType<typeof setTimeout>>();

  observe(element: HTMLElement, mode: MotionMode): void {
    const view = element.ownerDocument.defaultView;
    if (!view || typeof IntersectionObserver === 'undefined') return;
    this.observers ??= this.createObservers(view);
    this.targets.set(element, mode);
    this.observers.standard.observe(element);
    if (revealsOnScroll(mode)) this.observers.reveal.observe(element);
  }

  unobserve(element: HTMLElement): void {
    this.observers?.standard.unobserve(element);
    if (revealsOnScroll(this.targets.get(element))) this.observers?.reveal.unobserve(element);
    this.targets.delete(element);
    this.visiblePending.delete(element);
    element.classList.remove('motion-pending');
    this.finish(element);
  }

  private createObservers(view: Window): { standard: IntersectionObserver; reveal: IntersectionObserver } {
    const reducedMotion = view.matchMedia('(prefers-reduced-motion: reduce)');
    let lastScroll = view.scrollY;
    let lastScrollTime = view.performance.now();
    let lastFastMovement = -Infinity;
    let fastUntil = 0;
    const onScroll = () => {
      const now = view.performance.now();
      const distance = Math.abs(view.scrollY - lastScroll);
      const elapsed = now - lastScrollTime;
      lastScroll = view.scrollY;
      lastScrollTime = now;

      const jumped = distance >= Math.min(240, view.innerHeight * .32);
      const movingFast = elapsed <= 110 && distance >= Math.max(10, elapsed * 1.4);
      const sustained = movingFast && now - lastFastMovement <= 90;
      if (movingFast) lastFastMovement = now;
      if (!jumped && !sustained) return;

      fastUntil = now + 180;
      for (const element of this.running.keys()) this.finish(element);
      for (const element of this.visiblePending) this.unobserve(element);
    };
    const onFocus = (event: FocusEvent) => {
      const selector = '.motion-pending, .motion-intro, .motion-section, .motion-card';
      let element = (event.target as Element | null)?.closest<HTMLElement>(selector);
      while (element) {
        this.unobserve(element);
        element = element.parentElement?.closest<HTMLElement>(selector);
      }
    };
    const onPreferenceChange = () => {
      if (!reducedMotion.matches) return;
      for (const element of this.running.keys()) this.finish(element);
      for (const [element, mode] of this.targets) {
        if (revealsOnScroll(mode)) this.unobserve(element);
      }
    };

    view.addEventListener('scroll', onScroll, { passive: true });
    view.document.addEventListener('focusin', onFocus);
    reducedMotion.addEventListener('change', onPreferenceChange);
    const onIntersection: IntersectionObserverCallback = (entries, observer) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        const mode = this.targets.get(element);
        if (!mode) continue;
        if (mode === 'ambient') {
          element.classList.toggle('motion-in-view', entry.isIntersecting);
          continue;
        }
        const bounds = entry.rootBounds;
        const scrollingFast = view.performance.now() < fastUntil;
        if (revealsOnScroll(mode) && observer === standard) {
          if (!entry.isIntersecting) {
            this.visiblePending.delete(element);
            continue;
          }
          if (scrollingFast) {
            this.unobserve(element);
            continue;
          }
          // A short viewport may have too little room for the inset reveal area.
          if ((bounds?.height ?? view.innerHeight) >= 240) {
            this.visiblePending.add(element);
            continue;
          }
        }
        if (!entry.isIntersecting) continue;

        this.unobserve(element);
        if (reducedMotion.matches || scrollingFast || element.matches(':focus-within, :target, :has(:target)')) continue;
        // A restored scroll position can land in the middle of a section.
        if (bounds && revealsOnScroll(mode) && entry.boundingClientRect.top < bounds.top) continue;
        this.play(element, mode);
      }
    };

    const standard = new IntersectionObserver(onIntersection);
    const reveal = new IntersectionObserver(onIntersection, { rootMargin: '-72px 0px -115px' });

    this.destroyRef.onDestroy(() => {
      standard.disconnect();
      reveal.disconnect();
      view.removeEventListener('scroll', onScroll);
      view.document.removeEventListener('focusin', onFocus);
      reducedMotion.removeEventListener('change', onPreferenceChange);
      for (const element of this.running.keys()) this.finish(element);
      for (const element of this.targets.keys()) this.unobserve(element);
    });
    return { standard, reveal };
  }

  private play(element: HTMLElement, mode: keyof typeof entrances): void {
    const { className, settleAfter } = entrances[mode];
    element.classList.add(className);
    this.running.set(element, setTimeout(() => this.finish(element), settleAfter));
  }

  private finish(element: HTMLElement): void {
    const timer = this.running.get(element);
    if (timer === undefined) return;

    clearTimeout(timer);
    this.running.delete(element);
    element.classList.remove('motion-intro', 'motion-section', 'motion-card');
  }
}

@Directive({ selector: '[appMotion]' })
export class Motion implements OnInit {
  readonly appMotion = input<MotionMode>('section');
  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;

  constructor() {
    const observer = inject(MotionObserver);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!destroyRef.destroyed) observer.observe(this.element, this.appMotion());
    });
    destroyRef.onDestroy(() => observer.unobserve(this.element));
  }

  ngOnInit(): void {
    if (revealsOnScroll(this.appMotion()) && typeof IntersectionObserver !== 'undefined') {
      this.element.classList.add('motion-pending');
    }
  }
}
