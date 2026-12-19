import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DeviceStage } from './device-stage/device-stage';
import { IndustryExplorer } from './industry-explorer/industry-explorer';
import { contactUrl, phases, platforms, services, strengths, whatsappContacts, type Platform } from './landing-content';
import { Locale } from './locale';
import { ProjectArt } from './project-art';
import { latestProject, projects } from './portfolio-content';

@Component({
  selector: 'app-landing-page',
  imports: [DeviceStage, IndustryExplorer, ProjectArt, RouterLink],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css', './contact-section.css'],
})
export class LandingPage {
  protected readonly locale = inject(Locale);
  protected readonly activePlatform = signal<Platform>('web');
  protected readonly platforms = platforms;
  protected readonly activeCaption = computed(() => platforms.find((platform) => platform.id === this.activePlatform())!.caption);
  protected readonly selectedProjects = [latestProject, ...projects.filter((project) => ['paxi-go', 'adele', 'quarto'].includes(project.id))];
  protected readonly services = services;
  protected readonly strengths = strengths;
  protected readonly phases = phases;
  protected readonly contactUrl = contactUrl;
  protected readonly whatsappContacts = whatsappContacts;
}
