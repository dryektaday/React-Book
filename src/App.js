import {useState} from "react";
import BookCreate from "./components/BookCreate";
import BookList from "./components/BookList";

function App() {

    const [books, setBooks] = useState([]);
    // const [selectedBookId, setSelectedBookId] = useState(null);
    const createBook = async (title) => {
    // add hard code
        const updateBooks= [
            ...books,
            {id: Math.round(Math.random() * 9999), title}
        ];

        setBooks(updateBooks);
    };
    return(<div className="app">
        <BookList books={books}/>
        <BookCreate onCreate={createBook}/>
    </div>);
}

export default App