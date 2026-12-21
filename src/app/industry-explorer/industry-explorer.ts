import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Locale } from '../locale';
import { industries } from '../landing-content';
import { ProjectArt } from '../project-art';
import { latestProject } from '../portfolio-content';
import { Motion } from '../motion';
import { MotionTitle } from '../motion-title';

@Component({
  selector: 'app-industry-explorer',
  imports: [RouterLink, ProjectArt, Motion, MotionTitle],
  templateUrl: './industry-explorer.html',
  styleUrls: ['./industry-explorer.css', './industry-previews.css', './industry-workspaces.css'],
})
export class IndustryExplorer {
  protected readonly locale = inject(Locale);
  protected readonly industries = industries;
  protected readonly activeIndex = signal(0);
  protected readonly industry = computed(() => industries[this.activeIndex()]);
  protected readonly clinicProject = latestProject;
  protected readonly retailProducts = [
    { name: ['سماعات', 'Headphones'], price: '850', image: 'brand/headphones.svg' },
    { name: ['حقيبة', 'Backpack'], price: '620', image: 'brand/backpack.svg' },
  ] as const;
  protected readonly kitchenColumns = [
    { title: ['طلبات جديدة', 'New orders'], tickets: [
      { name: ['طاولة ٦', 'Table 6'], dish: ['بيتزا ومقبلات', 'Pizza & starters'], time: '2m' },
      { name: ['طلب توصيل', 'Delivery'], dish: ['برجر وبطاطس', 'Burger & fries'], time: '5m' },
    ] },
    { title: ['قيد التحضير', 'Preparing'], tickets: [
      { name: ['طاولة ٣', 'Table 3'], dish: ['باستا وسلطة', 'Pasta & salad'], time: '8m' },
      { name: ['طلب استلام', 'Pickup'], dish: ['ساندويتشات', 'Sandwiches'], time: '4m' },
    ] },
    { title: ['جاهز', 'Ready'], tickets: [
      { name: ['طاولة ٨', 'Table 8'], dish: ['وجبات الدجاج', 'Chicken meals'], time: '✓' },
    ] },
  ] as const;
  protected readonly schoolDays = [['الأحد', 'Sun'], ['الاثنين', 'Mon'], ['الثلاثاء', 'Tue'], ['الأربعاء', 'Wed']] as const;
  protected readonly schoolClasses = [
    [['رياضيات', 'Math'], ['علوم', 'Science'], ['لغة عربية', 'Arabic'], ['رياضيات', 'Math']],
    [['الإنجليزية', 'English'], ['رياضيات', 'Math'], ['فنون', 'Art'], ['علوم', 'Science']],
    [['علوم', 'Science'], ['فنون', 'Art'], ['رياضة', 'Sports'], ['الإنجليزية', 'English']],
  ] as const;
  protected readonly operationBars = [34, 63, 47, 78, 59, 92, 73];
}
