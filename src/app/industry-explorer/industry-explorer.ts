import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Locale } from '../locale';
import { industries } from '../landing-content';

@Component({
  selector: 'app-industry-explorer',
  imports: [RouterLink],
  templateUrl: './industry-explorer.html',
  styleUrl: './industry-explorer.css',
})
export class IndustryExplorer {
  protected readonly locale = inject(Locale);
  protected readonly industries = industries;
  protected readonly activeIndex = signal(0);
  protected readonly industry = computed(() => industries[this.activeIndex()]);
}
