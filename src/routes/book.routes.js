import bookController from '../controllers/book.controller.js';
import { H3, createRouter } from "h3";

    const bookRoute = createRouter();
    bookRoute.get("/api/books", bookController.getAllBooks);
    bookRoute.post("/api/books", bookController.createBook)

export default bookRoute;