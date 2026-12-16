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

export interface Planet {
    id: string;
    name: string;
    orbitalOrder: number;
    description: string;
    image: ImageReference | null;
    pointsOfInterest: PointOfInterest[];
}

export interface PlanetDetail extends Planet {
    navigation: PlanetNavigation;
}

export const planets: Planet[] = [
    {
        id: "mercury",
        name: "Mercury",
        orbitalOrder: 1,
        description: "Mercury is the planet nearest to the Sun, and the smallest planet in our solar system.",
        image: null,
        pointsOfInterest: []
    },
    {
        id: "venus",
        name: "Venus",
        orbitalOrder: 2,
        description: "Venus is the second planet from the Sun, and the hottest planet",
        image: null,
        pointsOfInterest: []
    },
    {
        id: "earth",
        name: "Earth",
        orbitalOrder: 3,
        description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life.",
        image: {
            url: "/images/planets/npp-cropped_print.jpg",
            alt: "Composite view of Earth showing North America, blue oceans, and white clouds.",
            credit: "NASA/NOAA/GSFC/Suomi NPP/VIIRS/Norman Kuring",
            sourceUrl: "https://science.nasa.gov/svs/npp-blue-marble-2/"
        },
        pointsOfInterest: [
            {
                id: "atmosphere",
                title: "Atmosphere",
                description: "Earth's atmosphere is mostly nitrogen and oxygen. It shapes weather and climate, and helps shield life from harmful solar radiation.",
                position: { x: 78, y: 26 },
                sourceUrl: "https://science.nasa.gov/earth/facts/"
            },
            {
                id: "oceans",
                title: "Oceans",
                description: "The global ocean covers about 71% of Earth's surface and holds roughly 97% of its water.",
                position: { x: 25, y: 65 },
                sourceUrl: "https://science.nasa.gov/earth/facts/"
            },
            {
                id: "exploration",
                title: "Exploration",
                description: "Satellites help us study Earth from orbit. Suomi NPP observes land, oceans, and the atmosphere to help scientists understand weather and climate.",
                position: { x: 48, y: 40 },
                sourceUrl: "https://science.nasa.gov/mission/suomi-npp/"
            }
        ]
    },    
    {
        id: "mars",
        name: "Mars",
        orbitalOrder: 4,
        description: "Mars is the fourth planet from the Sun. It is also known as the Red Planet for its orange-red appearance.",
        image: null,
        pointsOfInterest: []
    },
    {
        id: "jupiter",
        name: "Jupiter",
        orbitalOrder: 5,
        description: "Jupiter is the fifth planet from the Sun, and the largest planet in the solar system.",
        image: null,
        pointsOfInterest: []
    },
    {
        id: "saturn",
        name: "Saturn",
        orbitalOrder: 6,
        description: "Saturn is the sixth planet from the Sun. A gas giant known for its rings of ice and rock.",
        image: null,
        pointsOfInterest: []
    },
    {
        id: "uranus",
        name: "Uranus",
        orbitalOrder: 7,
        description: "Uranus is the seventh planet from the Sun. It rotates on a severe sideways tilt.",
        image: null,
        pointsOfInterest: []
    },
    {
        id: "neptune",
        name: "Neptune",
        orbitalOrder: 8,
        description: "Neptune is the farthest planet from the Sun. It is dark and cold, whipped by supersonic winds. ",
        image: null,
        pointsOfInterest: []
    }
]

export function getPlanetDetail(id: string): PlanetDetail | undefined {
    const orderedPlanets = [...planets].sort(
        (a, b) => a.orbitalOrder - b.orbitalOrder
    );

    const index = orderedPlanets.findIndex(planet => planet.id === id);
    const planet = orderedPlanets[index];

    if (!planet) {
        return undefined;
    }

    const previous = orderedPlanets[index - 1];
    const next = orderedPlanets[index + 1];

    return {
        ...planet,
        navigation: {
            previous: previous ? {id: previous.id, name: previous.name} : null,
            next: next ? {id: next.id, name: next.name} : null
        }
    }
}