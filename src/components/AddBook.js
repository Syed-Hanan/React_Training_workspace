import React, { useState } from 'react'
import BookService from '../services/BookService'
import { useNavigate } from 'react-router-dom'
import {Link} from "react-router-dom"

 function AddBook() {
    const service =BookService();
    const [book,setBook]=useState({
        bookId: ''
    });
    const navigate = useNavigate();

    const changeData =(obj) =>{
        setBook({...book,[obj.target.name]: obj.target.value});
    }

    const submitData =(event)=>{
        event.preventDefault();
        if(book.bookId==='0' || book.bookId.length===0)
            alert("Invalid book Id")
        else{
        service.addBook(book);
        navigate('/getallbooks')
        }
    }
  return (
    <div className='container'>
        <h1>add new book</h1>
        <form>
            <label>enter Book Id</label>
            <input type='text' name='bookId' value={book.bookId}
            onChange={changeData} className='form-control'/>

             <label>enter Book TITLE</label>
            <input type='text' name='title' value={book.title}
            onChange={changeData} className='form-control'/>

             <label>enter Book author</label>
            <input type='text' name='author' value={book.author}
            onChange={changeData} className='form-control'/>

             <label>enter Book publisher</label>
            <input type='text' name='publisher' value={book.publisher}
            onChange={changeData} className='form-control'/>

             <label>enter Book Price</label>
            <input type='text' name='price' value={book.price}
            onChange={changeData} className='form-control'/>

            <button className='ui button medium green' onClick={submitData}>Add</button>
              <Link to ={"/getallbooks"}
>
    <button className="btn bt"> cancel</button>
    </Link>
        </form>
      
    </div>
  )
}
export default AddBook;
