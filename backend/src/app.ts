import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import authRoutes from './routes/auth.routes';
import designRoutes from './routes/design.routes';
import orderRoutes from './routes/order.routes';
import userRoutes from './routes/user.routes';
import dashboardRoutes from './routes/dashboard.routes';
import { requireAuth } from './middlewares/auth.middleware';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { swaggerSpec } from './docs/swagger';

export const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/auth', authRoutes);

app.use('/api/designs', requireAuth, designRoutes);
app.use('/api/orders', requireAuth, orderRoutes);
app.use('/api/users', requireAuth, userRoutes);
app.use('/api/dashboard', requireAuth, dashboardRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
