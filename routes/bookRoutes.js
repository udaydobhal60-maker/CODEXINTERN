import express from "express";
import {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
} from "../controllers/bookController.js";

const router = express.Router();

router.route("/")
  .get(getBooks)
  .post(createBook);

router.route("/search")
  .get(searchBooks);

router.route("/:id")
  .get(getBookById)
  .put(updateBook)
  .delete(deleteBook);

export default router;
