import { Component, computed, inject, input } from '@angular/core';
import { Locale } from './locale';

@Component({
  selector: '[appMotionTitle]',
  host: { '[attr.aria-label]': 'label()' },
  template: `<span aria-hidden="true">
    @for (line of parts(); track $index; let lastLine = $last) {
      @for (word of line; track $index; let lastWord = $last) {
        <span class="motion-title-word">@for (part of word; track $index) {<span class="motion-title-part" [style.--motion-title-order]="part.order">{{ part.text }}</span>}</span>
        @if (!lastWord) { {{ ' ' }} }
      }
      @if (!lastLine) { <br> }
    }
  </span>`,
})
export class MotionTitle {
  readonly appMotionTitle = input.required<string | readonly string[]>();
  private readonly locale = inject(Locale);
  private readonly lines = computed(() => {
    const title = this.appMotionTitle();
    return typeof title === 'string' ? [title] : title;
  });
  protected readonly label = computed(() => this.lines().join(' '));
  protected readonly parts = computed(() => {
    const useWholeWords = this.locale.language() === 'ar';
    const lines = this.lines().map((line) => line.split(' ').map((word) => useWholeWords ? [word] : Array.from(word)));
    const lastPart = Math.max(1, lines.flat(2).length - 1);
    let index = 0;
    return lines.map((line) => line.map((word) => word.map((text) => ({ text, order: index++ / lastPart }))));
  });
}
