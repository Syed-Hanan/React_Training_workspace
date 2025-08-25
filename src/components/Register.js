import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import BookService from '../services/BookService';

function Register() {
    const [login, setLogin] = useState({
        username : '',
        password : '',
        role : ''
    });
    const service = BookService();
    const navigate = useNavigate();

    const onInputChange = (obj) => {
        setLogin({...login, [obj.target.name] : obj.target.value});
    }

     const onSubmit = (event) => {
        event.preventDefault();
        if(login.username.length===0 || login.password.length===0 ||login.role.length===0)
            alert("username/password/role fields must not be empty");
        else{
            service.addUser(login).then((response)=>{
                sessionStorage.setItem("role",response.data.role);
                sessionStorage.setItem("loginstatus",true);
                navigate("/login");
            });
        }
    }



  return (
    <div className="align-items-center container">
        <h1>Register</h1>
        <form >
           <div className="form-group justify-content-center">
            <label>Enter Username</label>
            <input type={"text"} name="username" className="form-control" style={{ width: '250px' }}
                value={login.username} onChange={onInputChange} /> 
            <label>Enter Password</label>
            <input type={"text"} name="password" className="form-control" style={{ width: '250px' }}
                value={login.password} onChange={onInputChange} /> 

            <label>Enter role</label>
            <input type={"text"} name="role" className="form-control" style={{ width: '250px' }}
                value={login.role} onChange={onInputChange} />    
                    
                     <button className="ui button medium green" onClick={onSubmit}>Register</button>
                 </div>
            </form>
        </div>
  )
}

export default Register
