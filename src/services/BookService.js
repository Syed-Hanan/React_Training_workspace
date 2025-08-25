import axios from "axios";
import { useNavigate } from "react-router-dom";

const BOOK_URI = "http://localhost:8383/library/book";
const USER_URI = "http://localhost:8383/library/user";

function BookService() {
    const navigate = useNavigate();
    const getBooks = () => {
        return axios.get(BOOK_URI);
    };
    const addBook = (book) => {
        return axios.post(BOOK_URI,book);
    };
    const delBook = (id) => {
        return axios.delete(BOOK_URI+`/${id}`);
    }
    const getBookById = (id) => {
        return axios.get(BOOK_URI+`/byid/${id}`);
    }
    const editBook = (book) => {
        return axios.put(BOOK_URI,book);
    }
    const loginValidate = async (login) => {
         return await axios.post(USER_URI+"/validate",login);
    }

    const addUser = async (login) => {
    return await axios.post(USER_URI + "/add", login);
}

    return Object.freeze({getBooks, addBook, delBook,getBookById, editBook, loginValidate,addUser});
}

export default BookService;
