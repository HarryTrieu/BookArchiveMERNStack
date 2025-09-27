import express from 'express';
import { PORT, mongoDBURL } from './config.js';
import mongoose from 'mongoose';
import { Book } from './models/bookModel.js';
import bookRoutes from './routes/booksRoute.js';
import cors from 'cors';

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware for CORS
app.use(cors({ origin: '*' }));



app.get('/', (req, res) => {
    console.log("request");
    return res.status(200).send("Hello from backend");
});

app.use('/books', bookRoutes);

mongoose
    .connect(mongoDBURL)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => console.error('Error connecting to MongoDB:', error));