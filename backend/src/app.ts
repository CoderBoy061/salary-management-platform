import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { employeeRouter } from './routes/employee.routes';
import { requestLogger } from './middlewares/request-logger';
import { logger } from './utils/logger';

export const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/employees', employeeRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error({ err }, 'Unhandled application error');
  res.status(500).json({ error: 'Internal server error' });
});
