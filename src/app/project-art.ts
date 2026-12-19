import { Component, inject, input } from '@angular/core';
import { Locale } from './locale';
import type { Project } from './portfolio-content';

@Component({
  selector: 'app-project-art',
  templateUrl: './project-art.html',
  styleUrls: ['./project-art.css', './project-phones.css'],
})
export class ProjectArt {
  readonly project = input.required<Project>();
  readonly featured = input(false);
  readonly composeCover = input(false);
  protected readonly locale = inject(Locale);
}
