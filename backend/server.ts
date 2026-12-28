require('dotenv').config();

import express from 'express';
import cors from 'cors';
import path from 'path';
import viewsRouter from './src/routes/views';
import parkingRouter from './src/routes/parking';

const PORT = process.env.PORT || 3000;
// console.log(`PORT: ${PORT}`);
const app = express();

app.use(express.json());
app.use(cors());
app.use('/', viewsRouter);
app.use('/api', parkingRouter);
app.use(express.static(path.join(process.cwd(), 'src', 'public')));

// app.get('/', (req, res) => {
//   res.render('index', { cartoKey: process.env.CARTO_API_KEY });
// });

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})