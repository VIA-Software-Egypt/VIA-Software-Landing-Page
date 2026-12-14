import { Component, signal } from '@angular/core';
import { DeviceStage } from './device-stage/device-stage';
import { IndustryExplorer } from './industry-explorer/industry-explorer';
import {
  contactUrl, featured, phases, platforms, projects, services, siteUrl, strengths,
  type Platform,
} from './landing-content';

@Component({
  selector: 'app-root',
  imports: [DeviceStage, IndustryExplorer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly platforms = platforms;
  protected readonly activePlatform = signal<Platform>('web');
  protected readonly menuOpen = signal(false);
  protected readonly featured = featured;
  protected readonly projects = projects;
  protected readonly services = services;
  protected readonly strengths = strengths;
  protected readonly phases = phases;
  protected readonly siteUrl = siteUrl;
  protected readonly contactUrl = contactUrl;

  protected closeMenuOnEscape(event: KeyboardEvent, menuButton: HTMLButtonElement): void {
    if (event.key === 'Escape' && this.menuOpen()) {
      this.menuOpen.set(false);
      menuButton.focus();
    }
  }
}
