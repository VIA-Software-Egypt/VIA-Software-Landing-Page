import { Component, computed, signal } from '@angular/core';
import { industries } from '../landing-content';

@Component({
  selector: 'app-industry-explorer',
  templateUrl: './industry-explorer.html',
  styleUrl: './industry-explorer.css',
})
export class IndustryExplorer {
  protected readonly industries = industries;
  protected readonly activeIndex = signal(0);
  protected readonly industry = computed(() => industries[this.activeIndex()]);
}
