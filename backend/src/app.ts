import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes';
import deviceRoutes from './routes/deviceRoutes';
import parentRoutes from './routes/parentRoutes';
import { apiRateLimit } from './middlewares/rateLimit';
import { errorHandler } from './middlewares/error';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('combined'));
app.use(apiRateLimit);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/auth', authRoutes);
app.use('/device', deviceRoutes);
app.use('/parent', parentRoutes);

app.use(errorHandler);
