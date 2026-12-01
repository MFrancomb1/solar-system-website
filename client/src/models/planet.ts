export interface PlanetSummary {
    id: string,
    name: string,
    orbitalOrder: number
}

export interface PlanetDetail extends PlanetSummary {
    description: string
}