require('dotenv').config();

import express from 'express';
import cors from 'cors';
import path from 'path';
import viewsRouter from './src/routes/views';

const PORT = process.env.PORT || 3000;
console.log(`PORT: ${PORT}`);
const app = express();

app.use(express.json());
app.use(cors());
app.use('/', viewsRouter);
app.use(express.static(path.join(process.cwd(), 'src', 'public')));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})