import express, { Application } from 'express';
import { healthRouter } from './routes/health';
import { exampleRouter } from './routes/example';

export function createApp(): Application {
  const app = express();

  app.use(express.json());
  app.use(healthRouter);
  app.use(exampleRouter);

  return app;
}
