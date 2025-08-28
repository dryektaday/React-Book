import {useState} from "react";
import BookCreate from "./components/BookCreate";
import BookList from "./components/BookList";

function App() {

    const [books, setBooks] = useState([]);
    // const [selectedBookId, setSelectedBookId] = useState(null);

    const editBookById = async (id, newTitle) => {
        const updateBooks = books.map((book) => {
            if (book.id === id) {
                return {...book, title: newTitle};
            }
            return book;
        });
        setBooks(updateBooks);
    };

    const createBook = async (title) => {
    // add hard code
        const updateBooks= [
            ...books,
            {id: Math.round(Math.random() * 9999), title}
        ];

        setBooks(updateBooks);
    };
    
    const deleteBookById = (id) => {
        const updatedBooks = books.filter((book) => book.id !== id);
        setBooks(updatedBooks);
    };

    return(<div className="app">
        <BookList onEdit={editBookById} books={books} onDelete={deleteBookById}/>
        <BookCreate onCreate={createBook}/>
    </div>);
}

export default App;