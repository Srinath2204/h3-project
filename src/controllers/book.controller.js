import { readBody } from "h3";
import Book from "../models/book.js";

const getAllBooks = async (event) => {
  try {
    const books = await Book.find();
    return {
        statusCode: 200,
        body: books,
    }
  } catch (error) {
    return error;
  }
};

const createBook = async (event) => {
  try {
    const bookData = await readBody(event);
    const newBook = new Book({
        title: bookData.title,
        author: bookData.author,
        description: bookData.description,
        genre: bookData.genre,
        publishedData: bookData.publishedData,
        createdBy: null,
      });
    const savedBook = await newBook.save();
    return {
      statusCode: 201,
      body: savedBook,
    };
  } catch (error) {
    console.log("1111111111");
    return error;
  }
};

const bookController = {
  getAllBooks,
  createBook,
};

export default bookController;
