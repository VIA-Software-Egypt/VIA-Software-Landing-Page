import { Component, input } from '@angular/core';
import type { Platform } from '../landing-content';

@Component({
  selector: 'app-device-stage',
  templateUrl: './device-stage.html',
  styleUrl: './device-stage.css',
})
export class DeviceStage {
  readonly activePlatform = input.required<Platform>();

  protected readonly tracking = [
    { name: 'Order placed', detail: 'Order received' },
    { name: 'Processing', detail: 'Preparing items' },
    { name: 'Out for delivery', detail: 'Courier assigned' },
    { name: 'Delivered', detail: 'Delivery status' },
  ];
  protected readonly products = [
    { name: 'Headphones', asset: 'brand/headphones.svg' },
    { name: 'Backpack', asset: 'brand/backpack.svg' },
  ];
  protected readonly chart = [32, 52, 44, 73, 64, 100];
}
