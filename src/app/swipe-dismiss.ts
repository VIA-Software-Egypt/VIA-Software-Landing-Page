import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

interface Drag {
  kind: 'pointer' | 'touch';
  id: number;
  startX: number;
  startY: number;
  lastY: number;
  lastTime: number;
  height: number;
  offset: number;
  velocity: number;
  active: boolean;
}

@Directive({ selector: 'dialog[appSwipeDismiss]' })
export class SwipeDismiss {
  private readonly dialog: HTMLDialogElement = inject(ElementRef<HTMLDialogElement>).nativeElement;
  private readonly listeners = new AbortController();
  private handle?: HTMLElement;
  private content?: HTMLElement;
  private drag?: Drag;
  private frame?: number;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!destroyRef.destroyed) this.connect();
    });
    destroyRef.onDestroy(() => {
      this.reset();
      this.listeners.abort();
    });
  }

  private connect(): void {
    this.handle = this.dialog.querySelector<HTMLElement>('.dialog-drag-surface') ?? undefined;
    this.content = this.dialog.querySelector<HTMLElement>('.dialog-content') ?? undefined;
    const signal = this.listeners.signal;

    this.handle?.addEventListener('pointerdown', this.onPointerDown, { signal });
    this.handle?.addEventListener('pointermove', this.onPointerMove, { signal });
    this.handle?.addEventListener('pointerup', this.onPointerUp, { signal });
    this.handle?.addEventListener('pointercancel', this.onPointerCancel, { signal });
    this.handle?.addEventListener('lostpointercapture', this.onPointerCancel, { signal });
    this.content?.addEventListener('touchstart', this.onTouchStart, { passive: true, signal });
    this.content?.addEventListener('touchend', this.onTouchEnd, { passive: false, signal });
    this.content?.addEventListener('touchcancel', this.onTouchCancel, { signal });
    this.dialog.addEventListener('close', () => this.reset(), { signal });
    this.dialog.addEventListener('beforetoggle', (event) => {
      if (event.newState === 'open') {
        this.dialog.classList.remove('swipe-dismissed');
        this.reset();
      }
    }, { signal });
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (!this.dialog.open || !event.isPrimary || event.button !== 0 || this.drag || this.isInteractive(event.target)) return;

    event.preventDefault();
    this.start('pointer', event.pointerId, event.clientX, event.clientY, event.timeStamp, true);
    this.handle?.setPointerCapture(event.pointerId);
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (this.drag?.kind !== 'pointer' || this.drag.id !== event.pointerId) return;
    this.update(event.clientY, event.timeStamp);
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (this.drag?.kind !== 'pointer' || this.drag.id !== event.pointerId) return;
    if (event.clientY !== this.drag.lastY) this.update(event.clientY, event.timeStamp);
    this.finish(event.timeStamp);
  };

  private readonly onPointerCancel = (event: PointerEvent): void => {
    if (this.drag?.kind === 'pointer' && this.drag.id === event.pointerId) this.reset();
  };

  private readonly onTouchStart = (event: TouchEvent): void => {
    if (event.touches.length !== 1) {
      if (this.drag?.kind === 'touch') this.reset();
      return;
    }
    if (!this.dialog.open || this.drag || !this.content || this.content.scrollTop > 1 || this.isInteractive(event.target)) return;

    const touch = event.touches[0];
    this.start('touch', touch.identifier, touch.clientX, touch.clientY, event.timeStamp, false);
    this.content.addEventListener('touchmove', this.onTouchMove, { passive: false, signal: this.listeners.signal });
  };

  private readonly onTouchMove = (event: TouchEvent): void => {
    const drag = this.drag;
    if (!drag || drag.kind !== 'touch') return;

    const touch = Array.from(event.touches).find((entry) => entry.identifier === drag.id);
    if (!touch || event.touches.length !== 1 || !event.cancelable) {
      this.reset();
      return;
    }

    if (!drag.active) {
      const x = Math.abs(touch.clientX - drag.startX);
      const y = touch.clientY - drag.startY;
      if (y < -5 || x > Math.max(8, y) || (this.content?.scrollTop ?? 0) > 1) {
        this.reset();
        return;
      }
      if (y < 6) return;
      drag.active = true;
      this.dialog.classList.add('is-dragging');
    }

    event.preventDefault();
    this.update(touch.clientY, event.timeStamp);
  };

  private readonly onTouchEnd = (event: TouchEvent): void => {
    const drag = this.drag;
    if (!drag || drag.kind !== 'touch') return;
    const touch = Array.from(event.changedTouches).find((entry) => entry.identifier === drag.id);
    if (!touch) return;

    if (drag.active && event.cancelable) event.preventDefault();
    if (drag.active && touch.clientY !== drag.lastY) this.update(touch.clientY, event.timeStamp);
    this.finish(event.timeStamp);
  };

  private readonly onTouchCancel = (): void => {
    if (this.drag?.kind === 'touch') this.reset();
  };

  private start(kind: Drag['kind'], id: number, x: number, y: number, time: number, active: boolean): void {
    this.dialog.classList.remove('swipe-dismissed');
    this.drag = { kind, id, startX: x, startY: y, lastY: y, lastTime: time, height: this.dialog.offsetHeight, offset: 0, velocity: 0, active };
    if (active) this.dialog.classList.add('is-dragging');
  }

  private update(y: number, time: number): void {
    const drag = this.drag;
    if (!drag) return;

    const elapsed = Math.max(1, time - drag.lastTime);
    drag.velocity = (y - drag.lastY) / elapsed;
    drag.lastY = y;
    drag.lastTime = time;
    drag.offset = Math.max(0, y - drag.startY);

    if (this.frame === undefined) {
      this.frame = this.dialog.ownerDocument.defaultView?.requestAnimationFrame(() => {
        this.frame = undefined;
        this.render();
      });
    }
  }

  private render(): void {
    const drag = this.drag;
    if (!drag?.active) return;

    this.dialog.style.setProperty('--drag-offset', `${drag.offset}px`);
    this.dialog.style.setProperty('--drag-backdrop', `${Math.max(.15, 1 - drag.offset / Math.max(1, drag.height))}`);
  }

  private finish(time: number): void {
    const drag = this.drag;
    if (!drag) return;

    const threshold = Math.max(75, Math.min(165, drag.height * .24));
    const flick = drag.offset > 45 && drag.velocity > .55 && time - drag.lastTime < 100;
    const dismiss = drag.active && (drag.offset >= threshold || flick);

    this.render();
    if (dismiss) this.dialog.classList.add('swipe-dismissed');
    this.reset();
    if (dismiss && this.dialog.open) this.dialog.close();
  }

  private reset(): void {
    const drag = this.drag;
    this.drag = undefined;
    if (this.frame !== undefined) this.dialog.ownerDocument.defaultView?.cancelAnimationFrame(this.frame);
    this.frame = undefined;
    this.content?.removeEventListener('touchmove', this.onTouchMove);
    if (drag?.kind === 'pointer' && this.handle?.hasPointerCapture(drag.id)) this.handle.releasePointerCapture(drag.id);
    this.dialog.classList.remove('is-dragging');
    this.dialog.style.removeProperty('--drag-offset');
    this.dialog.style.removeProperty('--drag-backdrop');
  }

  private isInteractive(target: EventTarget | null): boolean {
    return target instanceof Element && !!target.closest('a, button, input, textarea, select, [contenteditable]');
  }
}
