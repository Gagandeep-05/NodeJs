import express from 'express';
const app = express();
import userRoutes from './userRoute.js';

app.use('/',userRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));