import {useState} from "react";
import BookCreate from "./components/BookCreate";

function App() {

    const [books, setBooks] = useState([]);
    // const [selectedBookId, setSelectedBookId] = useState(null);
    const createBook = async (title) => {
        console.log("Used to add the book with:",title);
    };
    return(<div>
        <BookCreate onCreate={createBook}/>
    </div>);
}

export default App