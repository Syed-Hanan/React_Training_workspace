import React, { useEffect, useState } from 'react'
import BookService from '../services/BookService'
import { useNavigate, useParams } from 'react-router-dom'
import {Link} from "react-router-dom"

function EditBook() {
    const service =BookService();
    const [book,setBook] = useState({});
    const navigate =useNavigate();
    const {id}= useParams();

    useEffect(()=>{
        service.getBookById(id).then((response)=>{
            setBook(response.data);
        })
    },[]);

     const changeData =(obj) =>{
        setBook({...book,[obj.target.name]: obj.target.value});
    }

    const submitData =(event)=>{
        event.preventDefault();
       
        service.editBook(book);
        navigate('/getallbooks')
        
    }

  return (
     <div className='container'>
        <h1>Edit book</h1>
        <form>
            <label>enter Book Id</label>
            <input type='text' name='bookId' value={book.bookId}
            onChange={changeData} className='form-control' readOnly/>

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

export default EditBook
