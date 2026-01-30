import { Book } from '../../models/book'
import { BooksApiResponse } from '../../models/external-api/BooksApiResponse.ts'
import { BooksProvider } from '../../providers/books.ts'

  const booksProvider = (): BooksProvider => {

  const getBooks = async(): Promise<Book[]> => {
    return  fetch('https://6781684b85151f714b0aa5db.mockapi.io/api/v1/books')
                .then((response) => response.json() )
                .then( (data: BooksApiResponse[]): Book[] =>  
                    data.map((e: BooksApiResponse): Book => ({
                          author: e.author,
                          id: e.id,
                          name: e.name,
                          price: e.price,
                          unitsSold: e.units_sold
                    }))
                )
                .catch((error) => {
                  console.log(error)
                  return [];
                })
  }

  return {
    getBooks,
  }
}

export default booksProvider
