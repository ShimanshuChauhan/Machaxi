import express from "express";
import { addBook, getAllBooks, getBookById, updateBook } from "../controllers/bookController.js";
const router = express.Router();

router
  .get('/', getAllBooks)
  .post('/', addBook)

router
  .get('/:id', getBookById)
  .put('/:id', updateBook)

export default router;