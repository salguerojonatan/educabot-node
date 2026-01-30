import { MetricsResponse } from "../../models/metricsResponse";
import { BooksProvider } from "../../providers/books";
import { TBooksServices } from "../../providers/booksServices";
import { getBooksWrittenByAuthor, getCheapestBook, getMeanUnitsSold } from "../utils/BooksUtils";

const BookServices  = (metricsProvider: BooksProvider) : TBooksServices => {


    const GetMetrics = async(author: string) : MetricsResponse =>{
        const books = await metricsProvider.getBooks()

        const meanUnitsSold = getMeanUnitsSold(books)
        const cheapestBook = getCheapestBook(books)
        const booksWrittenByAuthor = author ? getBooksWrittenByAuthor(books, author) : []

        return {
             books_written_by_author: booksWrittenByAuthor,
             cheapest_book:  cheapestBook,
              mean_units_sold: meanUnitsSold    }
    }
    

    return {
    GetMetrics
  }
}

export default BookServices;