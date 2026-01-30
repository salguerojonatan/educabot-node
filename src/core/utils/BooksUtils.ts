import { Book } from "../../models/book"

const getMeanUnitsSold = (books: Book[]) : number => {
  if (books.length === 0) return 0
  const totalUnitsSold = books.reduce((sum, book) => sum + book.unitsSold, 0)
  return totalUnitsSold / books.length
}

const getCheapestBook = (books: Book[]) : Book | null => {
  if (books.length === 0) return null
  return books.reduce((cheapest, book) => {
    return book.price < cheapest.price ? book : cheapest
  }, books[0])
}

const getBooksWrittenByAuthor = (books: Book[], author: string) : Book[] => {
  return books.filter(book => book.author.toLowerCase() === author.toLowerCase())
}

export { getMeanUnitsSold, getCheapestBook, getBooksWrittenByAuthor}