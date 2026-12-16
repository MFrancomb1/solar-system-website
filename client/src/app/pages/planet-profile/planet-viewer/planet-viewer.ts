import { Component, ElementRef, computed, input, output, signal, viewChildren } from '@angular/core';
import { PlanetImageReference, PointOfInterest } from '../../../../models/planet';

@Component({
  selector: 'app-planet-viewer',
  imports: [],
  templateUrl: './planet-viewer.html',
  styleUrl: './planet-viewer.css',
})
export class PlanetViewer {
  readonly image = input.required<PlanetImageReference | null>();
  readonly pointsOfInterest = input.required<PointOfInterest[]>();
  readonly selectedPoiId = input<string | null>(null);
  readonly poiSelected = output<string>();

  readonly failedImageUrl = signal<string | null>(null);

  readonly availableImage = computed(() => {
    const image = this.image();

    if (image === null || image.url === this.failedImageUrl()) {
      return null;
    }

    return image;
  });

  readonly geometry = computed(() => {
    const image = this.availableImage();

    if (
      image === null
      || !Number.isFinite(image.width)
      || !Number.isFinite(image.height)
      || image.width <= 0
      || image.height <= 0
    ) {
      return null;
    }

    const width = 1024;
    const height = width * (image.height / image.width);

    if (!Number.isFinite(height) || height <= 0) {
      return null;
    }

    return {
      image,
      width,
      height,
      viewBox: `0 0 ${width} ${height}`
    };
  });

  private readonly poiControls =
    viewChildren<SVGElement, ElementRef<SVGElement>>('poiControl', {
      read: ElementRef
    });

  focusPoi(id: string): void {
    this.poiControls()
      .find(control =>
        control.nativeElement.getAttribute('data-poi-id') === id
      )
      ?.nativeElement.focus();
  }

  readonly renderedPois = computed(() => {
    const geometry = this.geometry();

    if (geometry === null) {
      return [];
    }

    return this.pointsOfInterest()
      .filter(poi => {
        const position = poi.position;

        return position != null
          && Number.isFinite(position.x)
          && Number.isFinite(position.y)
          && position.x >= 0
          && position.y >= 0
          && position.x <= 100
          && position.y <= 100;
      })
      .map(poi => ({
        ...poi,
        x: poi.position.x / 100 * geometry.width,
        y: poi.position.y / 100 * geometry.height
      }));
  });
}
