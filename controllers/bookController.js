let books = [
  { "id": 1, "title": "Clean Code", "author": "Robert C. Martin", "year": 2008 },
  { "id": 2, "title": "The Pragmatic Programmer", "author": "Andrew Hunt", "year": 1999 },
  { "id": 3, "title": "Design Patterns", "author": "Erich Gamma", "year": 1994 }
]

let newId = 4;

export const getAllBooks = (req, res, next) => {
  res.status(200).json({
    status: "success",
    data: books
  });
}

export const getBookById = (req, res, next) => {
  const { id } = req.params;
  const fetchBook = books.filter((book) => {
    return id == book.id
  });
  if (fetchBook.length == 0) {
    if (fetchBook.length == 0) {
      res.status(400).json({
        status: "fail",
        message: "No book found with that id"
      })
    }
  }
  res.status(200).json({
    status: "success",
    data: fetchBook
  })
}

export const addBook = (req, res, next) => {
  const { title, author, year } = req.body;
  if (!title || !author) res.status(404).json({
    status: "fail",
    message: "title and author are required"
  })

  let newBook = {
    id: newId,
    "author": "author",
    "title": title
  }

  if (year) newBook = { ...newBook, year };
  newId++;

  books = [...books, newBook];
  res.status(200).json({
    data: books
  })
}

export const updateBook = (req, res, next) => {
  const { id } = req.params;
  const bookExist = books.filter((book) => {
    return id == book.id;
  })

  console.log(bookExist);
  res.status(200).json({
    data: "data"
  })
}