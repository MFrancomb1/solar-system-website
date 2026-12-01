export interface Planet {
  id: string,
  name: string,
  orbitalOrder: number,
  description: string
}

export const planets: Planet[] = [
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
    }

]