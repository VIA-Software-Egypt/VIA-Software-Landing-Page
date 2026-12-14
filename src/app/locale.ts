import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';

export type Language = 'ar' | 'en';
export type Text = readonly [arabic: string, english: string];

@Injectable({ providedIn: 'root' })
export class Locale {
  private readonly document = inject(DOCUMENT);
  private readonly selection = signal<Language>(this.savedLanguage());
  readonly language = this.selection.asReadonly();

  constructor() {
    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      this.document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    });
  }

  text(value: Text): string {
    return value[this.language() === 'ar' ? 0 : 1];
  }

  toggle(): void {
    const language = this.language() === 'ar' ? 'en' : 'ar';
    this.selection.set(language);
    try {
      this.document.defaultView?.localStorage.setItem('via-language', language);
    } catch {
      // The current selection remains available without browser storage.
    }
  }

  private savedLanguage(): Language {
    try {
      return this.document.defaultView?.localStorage.getItem('via-language') === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  }
}
