import { Router } from 'express';

export const exampleRouter = Router();

exampleRouter.get('/example', (_req, res) => {
  res.json({ message: 'Hello from the example route' });
});
