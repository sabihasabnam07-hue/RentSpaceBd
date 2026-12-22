import express from 'express';

import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import routes from './routes/index.js';

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
app.use('/api', routes);

export default app;