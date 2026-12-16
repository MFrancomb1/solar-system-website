import { Component, output, input, signal } from '@angular/core';
import { PointOfInterest } from '../../../../models/planet';

@Component({
  selector: 'app-poi-panel',
  imports: [],
  templateUrl: './poi-panel.html',
  styleUrl: './poi-panel.css',
})
export class PoiPanel {
  readonly poi = input.required<PointOfInterest>();
  readonly closed = output<void>();
  readonly failedImageUrl = signal<string | null>(null);
}
