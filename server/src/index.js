import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from './config/db.js';
import env from './config/env.js';
import errorHandler from './middleware/errorHandler.js';

// Route imports
import authRoutes from './routes/auth.routes.js';
import contactRoutes from './routes/contacts.routes.js';
import companyRoutes from './routes/companies.routes.js';
import dealRoutes from './routes/deals.routes.js';
import activityRoutes from './routes/activities.routes.js';
import planRoutes from './routes/plans.routes.js';
import subscriptionRoutes from './routes/subscriptions.routes.js';
import invoiceRoutes from './routes/invoices.routes.js';
import paymentRoutes from './routes/payments.routes.js';
import quoteRoutes from './routes/quotes.routes.js';
import workflowRoutes from './routes/workflows.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import auditRoutes from './routes/audit.routes.js';
import portalRoutes from './routes/portal.routes.js';
import userRoutes from './routes/users.routes.js';

const app = express();

// Security middleware
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging
if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: `${env.APP_NAME} API is running`,
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/workflows', workflowRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/portal', portalRoutes);
app.use('/api/users', userRoutes);

// Static files for generated PDFs
app.use('/uploads', express.static('uploads'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// Error handler
app.use(errorHandler);

// Start server
const startServer = async () => {
  await connectDB();
  
  app.listen(env.PORT, () => {
    console.log(`\n🚀 ${env.APP_NAME} server running on port ${env.PORT}`);
    console.log(`📦 Environment: ${env.NODE_ENV}`);
    console.log(`💳 Payment Provider: ${env.useStripe ? 'Stripe' : 'Mock'}`);
    console.log(`📧 Email Provider: ${env.useEmail ? 'SMTP' : 'Console'}`);
    console.log(`🌐 API: http://localhost:${env.PORT}/api/health\n`);
  });
};

startServer();

export default app;
