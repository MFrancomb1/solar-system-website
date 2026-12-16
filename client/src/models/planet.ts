export interface PlanetSummary {
    id: string,
    name: string,
    orbitalOrder: number;
    description: string;
}

export interface ImageReference {
    url: string;
    alt: string;
    credit?: string;
    sourceUrl?: string;
}

export interface HotspotPosition {
    x: number;
    y: number;
}

export interface PointOfInterest {
    id: string;
    title: string;
    description: string;
    position: HotspotPosition;
    image?: ImageReference;
    sourceUrl?: string;
}

export interface PlanetReference {
    id: string;
    name: string;
}

export interface PlanetNavigation {
    previous: PlanetReference | null;
    next: PlanetReference | null;
}

export interface PlanetDetail extends PlanetSummary {
    image: ImageReference | null;
    pointsOfInterest: PointOfInterest[];
    navigation: PlanetNavigation;
}