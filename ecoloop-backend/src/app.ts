import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// এনভায়রনমেন্ট ভ্যারিয়েবল লোড করা
dotenv.config();

const app: Application = express();

// --- মিডলওয়্যার সেটআপ ---

// body parser middleware-> to parse json and urlencoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//cors middleware -- Cross-Origin Resource Sharing
 app.use(cors());



// basic test route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Ecoloop Backend API",
  });
});

/**
 * আপনার স্ক্রিনশট অনুযায়ী রাউট কানেকশন হবে এমন:
 * import rootRoutes from './routes/index.js';
 * app.use('/api/v1', rootRoutes);
 */

// --- ৪ব্যর্থ রাউট হ্যান্ডলার (Not Found Route) ---
app.all('/:path', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Can't find ${req.originalUrl} on this server!`
  });
});
/**
 * গ্লোবাল এরর হ্যান্ডলিং মিডলওয়্যার (আপনার স্ক্রিনশটের error.middleware.ts অনুযায়ী)
 * app.use(globalErrorHandler);
 */

export default app;