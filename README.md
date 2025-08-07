# Book Management API

A simple RESTful API built with Express.js for managing a collection of books.

## Features

- Get all books
- Add a new book
- Update existing book details
- Delete a book

## API Endpoints

### GET /books

- Returns all books in the collection
- Response: Array of book objects

### POST /books

- Adds a new book to the collection
- Required body parameters:
  - title: string
  - author: string
- Response: Newly created book object

### PUT /books/:id

- Updates an existing book's details
- URL parameter:
  - id: number (book ID)
- Body parameters:
  - title: string
  - author: string
- Response: Updated book object

### DELETE /books/:id

- Removes a book from the collection
- URL parameter:
  - id: number (book ID)
- Response: Updated array of remaining books


