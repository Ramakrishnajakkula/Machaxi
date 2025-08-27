const express = require('express');

const app = express();

app.use(express.json());

const books = require('./books.json');
console.log(books);

console.log(books.length);

const PORT=4000;
let authorBookCount;
Map<String,Number> authorBookCount;

app.get('/books/:id',(req,res)=>{
    const {id} = req.params;
    console.log(id);
    const a = books.filter(book=> book.id==id);
    console.log('hlo');
    console.log(a);
    if(a){
        return res.status(200).json({
            BookDetails: a
        })
    }
    return res.status(401).json({
        message: "Book Not Found"
    })
})

app.get('/books',(req,res)=>{
    const authorName = req.query.author;
    console.log(authorName);
    const authorBooks = books.filter(book=> book.author = authorName);
    if(!authorName){
        return res.status(200).json({
            books: books
        })
    }
    if(authorBooks){
        return res.status(200).json({
            books: authorBooks
        })
    }
    return res.status(401).json({
        message: 'Books not found'
    })
})


app.post('/books',(req,res)=>{
    const {title,author} = req.body;
    if(!title || !author){
        return res.status(401).json({
            message: 'Title and Author are mandatory'
        })
    }
    books.push({"id":books.length+1,title: title, author: author, year: new Date().getFullYear});
    return res.status(201).json({
        message: "Book added successfully",
        books: books
    })
});

app.put('/books/:id',(req,res)=>{
    const {id} = req.params
    const {title,author,year} = req.body;
    console.log(id);
    
    if(id<1){
        return res.status(400).json({
            messgae: "Book not found"
        })
    }
    const found = false;
    for(let i = 0;i<books.length;i++){
        if(books[i].id==id){
            found = true;
            books[i].title = title;
            books[i].author = author;
            books[i].year = year;
        }
    }
    if(found){
        return res.status(200).json({
            messgae: 'Book updated successfully'
        })
    }
    else{
        return res.status(400).json({
            message: "Book not found"
        })
    }
})

app.get('/books/stats',(req,res)=>{
    for(let i = 0;i<books.length;i++){
        const author = books[i].author;
        authorBookCount[author]++;
    }
    const response = {};
    for(let i = 0;i<authorBookCount.length;i++){
        response.push(authorBookCount[i].first,authorBookCount[i].second);
    }
    return res.status(200).json({
        response
    })
})

app.listen(PORT,()=>{
    console.log(`App is running on port ${PORT}`);
})