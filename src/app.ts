import express from 'express';
import usersRouter from './routes/users';
import { errorHandler, notFound } from './middleware/error';

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/users', usersRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
