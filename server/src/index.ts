import express, { Response, Request} from 'express';
import { planets, getPlanetDetail } from './planets.js';

const app = express();
const port = Number(process.env['PORT'] ?? 3000);


app.get("/api/planets", (req: Request, res: Response) => {
  res.status(200).json(planets.map(({id, name, orbitalOrder, description}) => ({id, name, orbitalOrder, description})));
})

app.get('/api/planets/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = req.params.id;

  const planet = getPlanetDetail(id);

  if (!planet) {
    res.status(404).json({"error": {
      "code": "PLANET_NOT_FOUND",
      "message": "Planet not found."
    }});
  } else {
    res.status(200).json(planet);
  }
})

app.listen(port, () => {
  console.log(`Express server listening on http://localhost:${port}`);
});
