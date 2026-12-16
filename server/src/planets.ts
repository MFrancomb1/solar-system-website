export interface ImageReference {
    url: string;
    alt: string;
    credit?: string;
    sourceUrl?: string;
}

export interface PlanetImageReference extends ImageReference {
    width: number;
    height: number;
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
    image: PlanetImageReference | null;
    pointsOfInterest: PointOfInterest[];
}

export interface PlanetDetail extends Planet {
    navigation: PlanetNavigation;
}

export const planets: Planet[] = [
    {
        "id": "mercury",
        "name": "Mercury",
        "orbitalOrder": 1,
        "description": "Mercury is the planet nearest to the Sun, and the smallest planet in our solar system.",
        "image": {
            "url": "/images/planets/mercury-globe.jpg",
            "alt": "Grayscale globe of Mercury showing a heavily cratered surface and broad smoother plains.",
            "credit": "NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",
            "sourceUrl": "https://science.nasa.gov/photojournal/mercury-globe-0n-180e/",
            "width": 1024,
            "height": 1024
        },
        "pointsOfInterest": [
            {
                "id": "cratered-surface",
                "title": "Cratered Surface",
                "description": "Mercury's rocky surface is covered with impact craters, giving it an appearance similar to Earth's Moon. Bright streaks around some craters are rays of material thrown out during impacts.",
                "position": {
                    "x": 35,
                    "y": 55
                },
                "sourceUrl": "https://science.nasa.gov/mercury/facts/"
            },
            {
                "id": "extreme-temperatures",
                "title": "Extreme Temperatures",
                "description": "Sunlit regions of Mercury become extremely hot, while nighttime temperatures fall sharply. Mercury has only a thin exosphere rather than a substantial atmosphere to retain heat.",
                "position": {
                    "x": 70,
                    "y": 35
                },
                "sourceUrl": "https://science.nasa.gov/mercury/facts/"
            },
            {
                "id": "messenger-mission",
                "title": "MESSENGER Mission",
                "description": "NASA's MESSENGER was the first spacecraft to orbit Mercury. It mapped the surface and studied the planet's composition and magnetic field before its mission ended in 2015.",
                "position": {
                    "x": 60,
                    "y": 75
                },
                "sourceUrl": "https://science.nasa.gov/mission/messenger/"
            }
        ]
    },
    {
        "id": "venus",
        "name": "Venus",
        "orbitalOrder": 2,
        "description": "Venus is the second planet from the Sun and the hottest planet in our solar system. This globe is a radar-based surface visualization with clouds removed.",
        "image": {
            "url": "/images/planets/venus-globe.jpg",
            "alt": "Color-coded, radar-based computer visualization of the surface of Venus with its clouds removed.",
            "credit": "NASA/JPL",
            "sourceUrl": "https://images.nasa.gov/details/PIA00271",
            "width": 1280,
            "height": 1280
        },
        "pointsOfInterest": [
            {
                "id": "atmosphere",
                "title": "Atmosphere",
                "description": "Venus has a dense atmosphere made mostly of carbon dioxide, with clouds containing sulfuric acid. Pressure at the surface is much greater than at sea level on Earth.",
                "position": {
                    "x": 72,
                    "y": 28
                },
                "sourceUrl": "https://science.nasa.gov/venus/facts/"
            },
            {
                "id": "greenhouse-effect",
                "title": "Greenhouse Effect",
                "description": "Venus's thick atmosphere traps heat through a powerful greenhouse effect. This makes its surface hotter than Mercury's, even though Venus is farther from the Sun.",
                "position": {
                    "x": 30,
                    "y": 40
                },
                "sourceUrl": "https://science.nasa.gov/venus/facts/"
            },
            {
                "id": "volcanic-surface",
                "title": "Volcanic Surface",
                "description": "Volcanoes and broad volcanic plains are important features of Venus. Radar observations let scientists map this terrain through the thick clouds that hide it from ordinary cameras.",
                "position": {
                    "x": 55,
                    "y": 65
                },
                "sourceUrl": "https://science.nasa.gov/venus/facts/"
            }
        ]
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
            sourceUrl: "https://science.nasa.gov/svs/npp-blue-marble-2/",
            width: 1024,
            height: 991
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
        image: {
            url: "/images/planets/mars-globe.jpg",
            alt: "Globe of Mars showing reddish cratered terrain and the dark Valles Marineris canyon system.",
            credit: "NASA/JPL-Caltech",
            sourceUrl: "https://science.nasa.gov/resource/mars-planet-globe/",
            width: 1280,
            height: 1280
        },
        pointsOfInterest: [
            {
                id: "olympus-mons",
                title: "Olympus Mons",
                description: "Olympus Mons is the largest volcano in the solar system. It is one of the enormous volcanoes that shaped the surface of Mars.",
                position: { x: 25, y: 38 },
                sourceUrl: "https://science.nasa.gov/mars/facts/"
            },
            {
                id: "polar-ice-caps",
                title: "Polar Ice Caps",
                description: "Seasonal polar caps form on Mars as carbon dioxide freezes during autumn and winter. In spring and summer, this ice changes directly into gas and returns to the atmosphere.",
                position: { x: 55, y: 18 },
                sourceUrl: "https://www.usgs.gov/publications/mars-atmospheric-surface-interactions-and-co2-cycle"
            },
            {
                id: "rover-exploration",
                title: "Rover Exploration",
                description: "NASA's Perseverance rover investigates whether ancient Mars had conditions suitable for microbial life and searches for signs of that life. It also collects samples of rock and loose surface material for possible future study on Earth.",
                position: { x: 70, y: 62 },
                sourceUrl: "https://science.nasa.gov/mission/mars-2020-perseverance/"
            }
        ]
    },
    {
        "id": "jupiter",
        "name": "Jupiter",
        "orbitalOrder": 5,
        "description": "Jupiter is the fifth planet from the Sun and the largest planet in our solar system. This gas giant has colorful cloud bands and powerful storms.",
        "image": {
            "url": "/images/planets/jupiter-globe.jpg",
            "alt": "Cassini mosaic showing the globe of Jupiter, striped cloud bands and the Great Red Spot.",
            "credit": "NASA/JPL/Space Science Institute",
            "sourceUrl": "https://images.nasa.gov/details/PIA04866",
            "width": 1024,
            "height": 1280
        },
        "pointsOfInterest": [
            {
                "id": "great-red-spot",
                "title": "Great Red Spot",
                "description": "The Great Red Spot is a giant, long-lived storm in Jupiter's atmosphere. Its swirling clouds have been observed for centuries, and spacecraft help scientists study how deeply the storm extends.",
                "position": {
                    "x": 55,
                    "y": 66
                },
                "sourceUrl": "https://science.nasa.gov/jupiter/facts/"
            },
            {
                "id": "atmosphere",
                "title": "Atmosphere",
                "description": "Jupiter's atmosphere is dominated by hydrogen and helium. Strong winds organize its clouds into darker belts and lighter zones that move in opposing directions.",
                "position": {
                    "x": 35,
                    "y": 37
                },
                "sourceUrl": "https://science.nasa.gov/jupiter/facts/"
            },
            {
                "id": "galilean-moons",
                "title": "Galilean Moons",
                "description": "Io, Europa, Ganymede and Callisto are Jupiter's four largest moons, known as the Galilean moons. Their varied environments include Io's active volcanoes and Europa's icy surface.",
                "position": {
                    "x": 70,
                    "y": 50
                },
                "sourceUrl": "https://science.nasa.gov/jupiter/facts/"
            }
        ]
    },
    {
        "id": "saturn",
        "name": "Saturn",
        "orbitalOrder": 6,
        "description": "Saturn is the sixth planet from the Sun. Its broad rings surround a gas giant made mostly of hydrogen and helium.",
        "image": {
            "url": "/images/planets/saturn-globe.jpg",
            "alt": "Cassini view of Saturn with its complete wide ring system and softly banded atmosphere.",
            "credit": "NASA/JPL/Space Science Institute",
            "sourceUrl": "https://images.nasa.gov/details/PIA11141",
            "width": 1280,
            "height": 619
        },
        "pointsOfInterest": [
            {
                "id": "rings",
                "title": "Rings",
                "description": "Saturn's rings consist of countless separate particles, mostly ice with rocky material and dust. These particles orbit Saturn rather than forming a single solid disk.",
                "position": {
                    "x": 22,
                    "y": 50
                },
                "sourceUrl": "https://science.nasa.gov/saturn/facts/"
            },
            {
                "id": "atmosphere",
                "title": "Atmosphere",
                "description": "Saturn's cloud bands and storms form in an atmosphere dominated by hydrogen and helium. A remarkable six-sided jet-stream pattern surrounds the north pole.",
                "position": {
                    "x": 50,
                    "y": 45
                },
                "sourceUrl": "https://science.nasa.gov/saturn/facts/"
            },
            {
                "id": "titan",
                "title": "Titan",
                "description": "Titan is Saturn's largest moon and has a thick atmosphere made mostly of nitrogen. Its surface has rivers, lakes and seas of liquid methane and ethane.",
                "position": {
                    "x": 65,
                    "y": 62
                },
                "sourceUrl": "https://science.nasa.gov/saturn/moons/titan/facts/"
            }
        ]
    },
    {
        "id": "uranus",
        "name": "Uranus",
        "orbitalOrder": 7,
        "description": "Uranus is the seventh planet from the Sun. This blue-green ice giant rotates with its axis tilted almost onto its side.",
        "image": {
            "url": "/images/planets/uranus-globe.jpg",
            "alt": "Voyager 2 view of the pale blue-green globe of Uranus against black space.",
            "credit": "NASA/JPL-Caltech",
            "sourceUrl": "https://images.nasa.gov/details/PIA18182",
            "width": 1280,
            "height": 1280
        },
        "pointsOfInterest": [
            {
                "id": "axial-tilt",
                "title": "Axial Tilt",
                "description": "Uranus rotates almost on its side compared with the plane of its orbit. This unusual tilt produces extreme seasons, with long periods of sunlight or darkness near its poles.",
                "position": {
                    "x": 50,
                    "y": 25
                },
                "sourceUrl": "https://science.nasa.gov/uranus/facts/"
            },
            {
                "id": "atmosphere",
                "title": "Atmosphere",
                "description": "Uranus has an atmosphere made mostly of hydrogen and helium, with a smaller amount of methane. Methane absorbs red light and contributes to the planet's blue-green appearance.",
                "position": {
                    "x": 36,
                    "y": 55
                },
                "sourceUrl": "https://science.nasa.gov/uranus/facts/"
            },
            {
                "id": "rings",
                "title": "Rings",
                "description": "Uranus has a system of faint rings that are much less conspicuous than those of Saturn. Its inner rings are mostly narrow and dark.",
                "position": {
                    "x": 70,
                    "y": 62
                },
                "sourceUrl": "https://science.nasa.gov/uranus/facts/"
            }
        ]
    },
    {
        "id": "neptune",
        "name": "Neptune",
        "orbitalOrder": 8,
        "description": "Neptune is the eighth and most distant planet from the Sun. This ice giant has strong winds and changing storms; the Voyager image uses enhanced color to reveal atmospheric features.",
        "image": {
            "url": "/images/planets/neptune-globe.jpg",
            "alt": "Enhanced-color Voyager 2 view of Neptune showing dark storms and bright clouds; the deep blue is not a natural-color rendering.",
            "credit": "NASA/JPL",
            "sourceUrl": "https://images.nasa.gov/details/PIA01492",
            "width": 1280,
            "height": 1278
        },
        "pointsOfInterest": [
            {
                "id": "storms",
                "title": "Storms",
                "description": "Neptune's atmosphere contains large storms and powerful winds. Voyager 2 photographed a Great Dark Spot in 1989, but later observations showed that this particular storm had disappeared.",
                "position": {
                    "x": 50,
                    "y": 48
                },
                "sourceUrl": "https://science.nasa.gov/neptune/facts/"
            },
            {
                "id": "atmosphere",
                "title": "Atmosphere",
                "description": "Neptune's atmosphere is made mostly of hydrogen and helium, with some methane. Methane absorbs red light, while clouds and hazes also influence the planet's appearance.",
                "position": {
                    "x": 30,
                    "y": 33
                },
                "sourceUrl": "https://science.nasa.gov/neptune/facts/"
            },
            {
                "id": "triton",
                "title": "Triton",
                "description": "Triton is Neptune's largest moon and orbits in the opposite direction to the planet's rotation. This unusual orbit suggests Neptune captured it rather than the moon forming alongside the planet.",
                "position": {
                    "x": 68,
                    "y": 65
                },
                "sourceUrl": "https://science.nasa.gov/neptune/facts/"
            }
        ]
    },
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