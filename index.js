import express from "express"
const app = express()

app.use(express.json())

const books = [{
    id:1,
    title:"The Great Gatsby",
    author:"F. Scott Fitzgerald"
  },{
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee' 
  },{
    id: 3,
    title: '1984',
    author: 'George Orwell' 
}]
let nextId = 4;
app.get('/books',(req,res)=>{
    res.status(200).json({books})
})

app.post('/books',(req,res)=>{
    const {title,author} = req.body

    if (!title || !author) {
        return res.status(400).send('Title and author are required.');
    }
    const newBook = {
        id:nextId++,
        title:title,
        author:author
    }
    books.push(newBook)
    res.status(200).json({newBook})
})
app.put("/books/:id",(req,res)=>{
    const id = parseInt(req.params.id)
    const book = books.find(b=>b.id === id)
    if(!book){
        req.status(401).json({
            msg:"The book with the given ID was not found."
        })
    }
    const {title,author} = req.body;
    if((title||author)=="")
        res.json({ mag:"please enter the title and author"})
    book.title = title;
    book.author = author;
    
    res.status(200).json(book);
})
app.delete('/books/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b=>b.id === id)
    
    books.splice(bookIndex,1)
    res.status(200).json(books);
})
app.listen(3000,()=>{
    console.log("App is running on port 3000");
})

