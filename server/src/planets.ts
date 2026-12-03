export interface Planet {
  id: string,
  name: string,
  orbitalOrder: number,
  description: string
}

export const planets: Planet[] = [
    {
        id: "mercury",
        name: "Mercury",
        orbitalOrder: 1,
        description: "Mercury is the planet nearest to the Sun, and the smallest planet in our solar system."
    },
    {
        id: "venus",
        name: "Venus",
        orbitalOrder: 2,
        description: "Venus is the second planet from the Sun, and the hottest planet"
    },
    {
        id: "earth",
        name: "Earth",
        orbitalOrder: 3,
        description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life."
    },    
    {
        id: "mars",
        name: "Mars",
        orbitalOrder: 4,
        description: "Mars is the fourth planet from the Sun. It is also known as the Red Planet for its orange-red appearance."
    },
    {
        id: "jupiter",
        name: "Jupiter",
        orbitalOrder: 5,
        description: "Jupiter is the fifth planet from the Sun, and the largest planet in the solar system."
    },
    {
        id: "saturn",
        name: "Saturn",
        orbitalOrder: 6,
        description: "Saturn is the sixth planet from the Sun. A gas giant known for its rings of ice and rock."
    },
    {
        id: "uranus",
        name: "Uranus",
        orbitalOrder: 7,
        description: "Uranus is the seventh planet from the Sun. It rotates on a severe sideways tilt."
    },
    {
        id: "neptune",
        name: "Neptune",
        orbitalOrder: 8,
        description: "Neptune is the farthest planet from the Sun. It is dark and cold, whipped by supersonic winds. "
    }
]