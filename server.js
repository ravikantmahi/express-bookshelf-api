const express = require('express');
const app = express();

app.use(express.json()); // Middleware to parse JSON body

let library = [
    {id: 1, title: 'Book 1', author: 'Author 1'},
    {id: 2, title: 'Book 2', author: 'Author 2'},
    {id: 3, title: 'Book 3', author: 'Author 3'},
]

// GET Route: Fetch all books
app.get('/api/books', (req, res) => {
    res.status(200).json(library);
})  

// POST Route: Add a new book
app.post('/api/books', (req, res)=>{
    const {title, author} = req.body;

    // basic validation
    if(!title || !author)
    {
        return res.status(400).json({message: 'Title and author are required'});
    }
    
    const newBook = { id: library.length +1, title, author};
    library.push(newBook);
    res.status(201).json(newBook);  // 201 means "Created"
    console.log('Book added successfully');
})


app.listen(5000, () => {
    console.log('Server api is running on port 5000');
})