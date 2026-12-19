import { Component, inject, input } from '@angular/core';
import type { Platform } from '../landing-content';
import { Locale } from '../locale';

@Component({
  selector: 'app-device-stage',
  templateUrl: './device-stage.html',
  styleUrls: ['./device-stage.css', './device-screens.css'],
})
export class DeviceStage {
  readonly activePlatform = input.required<Platform>();
  protected readonly locale = inject(Locale);
  protected readonly tracking = [
    { name: ['تم الطلب', 'Order placed'], detail: ['تلقّينا طلبك', 'Order received'] },
    { name: ['قيد التحضير', 'Processing'], detail: ['نُعِدّ طلبك', 'Preparing items'] },
    { name: ['في الطريق', 'Out for delivery'], detail: ['مع المندوب', 'Courier assigned'] },
    { name: ['تم التوصيل', 'Delivered'], detail: ['حالة التوصيل', 'Delivery status'] },
  ] as const;
  protected readonly products = [
    { name: ['سماعات', 'Headphones'], asset: 'brand/headphones.svg' },
    { name: ['حقيبة ظهر', 'Backpack'], asset: 'brand/backpack.svg' },
  ] as const;
  protected readonly chart = [32, 52, 44, 73, 64, 100];
}
