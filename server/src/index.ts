import express, { Response, Request} from 'express';
import { planets, getPlanetDetail } from './planets.js';

import {
  fetchNasaMetadata,
  normalizeNasaImage
} from './nasa-service.js';

const app = express();
const port = Number(process.env['PORT'] ?? 3000);


app.get("/api/planets", (req: Request, res: Response) => {
  res.status(200).json(planets.map(({id, name, orbitalOrder, description}) => ({id, name, orbitalOrder, description})));
})

app.get('/api/planets/:id', async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const planet = getPlanetDetail(req.params.id);

  if (!planet) {
    res.status(404).json({
      error: {
        code: "PLANET_NOT_FOUND",
        message: "Planet not found."
      }
    });
    return;
  }

  let detail = planet;

  if (
    planet.id === "mars"
    && planet.pointsOfInterest.some(
      poi => poi.id === "rover-exploration"
    )
  ) {
    const nasaId = "PIA24542";
    const payload = await fetchNasaMetadata(nasaId);

    const image = normalizeNasaImage(payload, nasaId, {
      alt: "Perseverance rover on Mars with the small Ingenuity helicopter nearby.",
      credit: "NASA/JPL-Caltech/MSSS",
      sourceUrl: "https://science.nasa.gov/photojournal/perseverances-selfie-with-ingenuity/"
    });

    if (image !== null) {
      detail = {
        ...planet,
        pointsOfInterest: planet.pointsOfInterest.map(poi =>
          poi.id === "rover-exploration"
            ? { ...poi, image }
            : poi
        )
      };
    }
  }

  res.status(200).json(detail);
});

app.listen(port, () => {
  console.log(`Express server listening on http://localhost:${port}`);
});
