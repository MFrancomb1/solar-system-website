import { Component, computed, input, output, signal } from '@angular/core';
import { PlanetSummary } from '../../../../models/planet';

interface PlanetDisplayConfig {
  orbitalRadius: number;
  visualRadius: number;
  angleDegrees: number;
  color: string;
}

@Component({
  selector: 'app-orbital-map',
  imports: [],
  templateUrl: './orbital-map.html',
  styleUrl: './orbital-map.css',
})
export class OrbitalMap {
  readonly centerX = 500;
  readonly centerY = 500;

  readonly planets = input.required<PlanetSummary[]>();
  readonly planetSelected = output<string>();
  readonly hoveredPlanetId = signal<string | null>(null);
  readonly focusedPlanetId = signal<string | null>(null);

  readonly tooltipDismissed = signal(false);
  private closeTimer: ReturnType<typeof setTimeout> | undefined;

  readonly planetConfigs: Record<string, PlanetDisplayConfig> = {
    mercury: {
      orbitalRadius: 90,
      visualRadius: 7,
      angleDegrees: 170,
      color: '#a3a3a3'
    },
    venus: {
      orbitalRadius: 145,
      visualRadius: 11,
      angleDegrees: 250,
      color: '#e5c07b'
    },
    earth: {
      orbitalRadius: 200,
      visualRadius: 12,
      angleDegrees: 45,
      color: '#38bdf8'
    },
    mars: {
      orbitalRadius: 250,
      visualRadius: 10,
      angleDegrees: 210,
      color: '#ef754f'
    },
    jupiter: {
      orbitalRadius: 305,
      visualRadius: 24,
      angleDegrees: 25,
      color: '#d6ad83'
    },
    saturn: {
      orbitalRadius: 360,
      visualRadius: 21,
      angleDegrees: 145,
      color: '#e5d39a'
    },
    uranus: {
      orbitalRadius: 410,
      visualRadius: 16,
      angleDegrees: 305,
      color: '#7dd3d8'
    },
    neptune: {
      orbitalRadius: 460,
      visualRadius: 14,
      angleDegrees: 340,
      color: '#4f7fea'
    }
  }

  readonly renderedPlanets = computed(() =>
    this.planets().flatMap(planet => {
      const config = this.planetConfigs[planet.id];

      if (!config) {
        return [];
      }

      const angleRadians = config.angleDegrees * Math.PI / 180;

      return [{
        ...planet,
        ...config,
        x: this.centerX +
          config.orbitalRadius * Math.cos(angleRadians),
        y: this.centerY +
          config.orbitalRadius * Math.sin(angleRadians),
      }];
    })
  );

  readonly activePlanet = computed(() => {
    if (this.tooltipDismissed()) {
      return null;
    }

    const id = this.hoveredPlanetId() ?? this.focusedPlanetId();

    return this.renderedPlanets().find(
      planet => planet.id === id
    ) ?? null;
  });

  hoverPlanet(id: string): void {
    this.cancelTooltipClose();
    this.hoveredPlanetId.set(id);
    this.tooltipDismissed.set(false);
  }

  focusPlanet(id: string): void {
    this.cancelTooltipClose();
    this.hoveredPlanetId.set(null);
    this.focusedPlanetId.set(id);
    this.tooltipDismissed.set(false);
  }

  scheduleTooltipClose(): void {
    this.cancelTooltipClose();

    this.closeTimer = setTimeout(() => {
      this.hoveredPlanetId.set(null);
      this.closeTimer = undefined;
    }, 250);
  }

  dismissTooltip(): void {
    this.cancelTooltipClose();
    this.hoveredPlanetId.set(null);
    this.tooltipDismissed.set(true);
  }

  private cancelTooltipClose(): void {
    if (this.closeTimer !== undefined) {
      clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }
  }

  ngOnDestroy(): void {
    this.cancelTooltipClose();
  }

}
