import express from 'express';
import { Book } from '../models/bookModel.js';


const router = express.Router();

// Route to Save a new book
router.post('/', async (req, res) => {
    try {
        if(
            !req.body.title ||
            !req.body.author ||
            !req.body.publishedYear
        ) {
            return res.status(400).json({ message: 'Please provide title, author and published year' });
        }
        const newBook = {
            title: req.body.title,
            author: req.body.author,
            publishedYear: req.body.publishedYear,
        };
        const book = await Book.create(newBook);

        return res.status(201).send(book);
    }
    catch (error) {
        console.log(error.message);
        res.status(500).json({ message: error.message  });
    }
});

//Route to get all books
router.get('/', async (req, res) => {
    try {
        const books = await Book.find({});
        return res.status(200).json({
            count: books.length,
            data: books
        })
    }
    catch (error) {
        console.log(error.message);
        res.status(500).send({ message: error.message });
    }
});

//Route to get a single book by id
router.get('/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if(!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        return res.status(200).json(book);
    }
    catch (error) {
        console.log(error.message);
        res.status(500).send({ message: error.message });
    }
});

//Route to update a book by id
router.put('/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        return res.status(200).json(
            { message: 'Book updated successfully', data: book }
        );
    }
    catch (error) {
        console.log(error.message);
        res.status(500).send({ message: error.message });
    }
});

//Route to delete a book by id
router.delete('/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if(!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        return res.status(200).json({ message: 'Book deleted successfully' });
    }
    catch (error) {
        console.log(error.message);
        res.status(500).send({ message: error.message });
    }
});

export default router;