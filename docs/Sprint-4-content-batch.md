# Sprint 4.4 - Consolidated remaining planet content

Prepared December 16, 2026 at the student's request to skip intermediate reviews and conserve usage. This is a complete student-applied copy/paste package; application source and repository assets have not been changed by Codex. No dependency, Angular/template/CSS or NASA route change is required. Preserve Earth, Mars, array ordering, types and getPlanetDetail.

## 1. Copy the five reviewed images

Mercury is already installed. All five additional images were fetched from actual NASA API result links, decoded with Pillow and visually inspected. Use these exact temporary files so dimensions match the code. Copy from the repository root:

```powershell
Copy-Item -LiteralPath "$env:TEMP/solar-system-venus-batch.jpg" -Destination "./client/public/images/planets/venus-globe.jpg"
Copy-Item -LiteralPath "$env:TEMP/solar-system-jupiter-batch.jpg" -Destination "./client/public/images/planets/jupiter-globe.jpg"
Copy-Item -LiteralPath "$env:TEMP/solar-system-saturn-batch.jpg" -Destination "./client/public/images/planets/saturn-globe.jpg"
Copy-Item -LiteralPath "$env:TEMP/solar-system-uranus-batch.jpg" -Destination "./client/public/images/planets/uranus-globe.jpg"
Copy-Item -LiteralPath "$env:TEMP/solar-system-neptune-batch.jpg" -Destination "./client/public/images/planets/neptune-globe.jpg"
```

| Image | NASA ID/source | Actual dimensions | Actual bytes |
| --- | --- | --- | --- |
| venus-globe.jpg | [PIA00271](https://images.nasa.gov/details/PIA00271) | 1280 x 1280 | 213,951 |
| jupiter-globe.jpg | [PIA04866](https://images.nasa.gov/details/PIA04866) | 1024 x 1280 | 66,121 |
| saturn-globe.jpg | [PIA11141](https://images.nasa.gov/details/PIA11141) | 1280 x 619 | 29,515 |
| uranus-globe.jpg | [PIA18182](https://images.nasa.gov/details/PIA18182) | 1280 x 1280 | 48,834 |
| neptune-globe.jpg | [PIA01492](https://images.nasa.gov/details/PIA01492) | 1280 x 1278 | 95,111 |

Venus is a color-coded radar-based surface visualization with clouds removed, not an ordinary visible-light photograph. Its topic text makes this explicit. Neptune is an enhanced-color historical Voyager view, not an exact natural-color representation. Jupiter is a taller mosaic and Saturn includes its full wide rings; retain their actual aspect ratios. The markers below are thematic interface locations, not exact scientific feature or moon locations. Moons and Uranus's faint rings need not be visible in the primary image.

Attribution/usage: retain the full credits and source links below. NASA educational/informational media guidance and JPL image-use provisions support this educational use; do not claim all third-party NASA-hosted images are public domain. No additional restrictions were identified on the reviewed API asset records. Sources: [NASA media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/), [JPL image use](https://www.jpl.nasa.gov/jpl-image-use-policy/). Mercury's legacy mission-specific policy link was inaccessible earlier; that limitation remains documented in PROGRESS.md.

## 2. Replace only these six existing objects

In server/src/planets.ts, replace each matching planet object inside the existing planets array. Keep the comma separating each array item. Do not paste a second planets declaration or replace Earth/Mars. Mercury's block preserves its existing image and adds its three POIs. The other five blocks add their images and three topics. The following JSON-style object literals are valid TypeScript Planet objects.

### Mercury

Educational source: [Mercury facts](https://science.nasa.gov/mercury/facts/). Mission source: [MESSENGER](https://science.nasa.gov/mission/messenger/).

```typescript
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
```

### Venus

Educational source: [Venus facts](https://science.nasa.gov/venus/facts/).

```typescript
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
```

### Jupiter

Educational source: [Jupiter facts](https://science.nasa.gov/jupiter/facts/).

```typescript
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
```

### Saturn

Educational source: [Saturn facts](https://science.nasa.gov/saturn/facts/). Moon source: [Titan facts](https://science.nasa.gov/saturn/moons/titan/facts/).

```typescript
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
```

### Uranus

Educational source: [Uranus facts](https://science.nasa.gov/uranus/facts/).

```typescript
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
```

### Neptune

Educational source: [Neptune facts](https://science.nasa.gov/neptune/facts/).

```typescript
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
```

## 3. Check the completed batch

Save planets.ts, restart Angular if any new static asset returns 404, and visit all eight profiles. Each should have three named markers, one attributed primary image and correct neighbor links. Confirm source links, topic switch/close/focus and route reset. Check Saturn at narrow widths: its wide image reduces visible planet size; do not change the dimensions to force a square. Mercury has no previous and Neptune has no next. Never replace the main Earth asset or remove the two larger Earth JPEGs during this sprint.

The server inventory test now expects the completed eight-profile batch (attributed local images, positive finite dimensions, three distinct sourced topics each). It remains unrun and is expected to fail until the student applies all six records. Existing controlled client fixtures intentionally include missing-image/empty-topic cases; those are valid error-state fixtures and should not all be replaced with rich content.

4.4 is prepared, not marked implemented: application source must first contain this data. Unit tests/builds, live all-eight verification and final browser acceptance belong to 4.5. The panel-height/media-sizing fix remains a high-priority 4.5 item. Keep NASA runtime enrichment limited to Mars; additional remote images/caching are optional.
