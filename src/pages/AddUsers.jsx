import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";

export let AddUsers = ()=>{
    let [values,setValues] = useState({username:"",email:"",name:""});

    let change = (e)=>{
        setValues({...values,[e.target.name]:e.target.value})
    }

    let navigate = useNavigate();
    let sendUsers = (e)=>{
        console.log(values)
        e.preventDefault();
        axios.post("http://localhost:2000/users",values)
        .then(()=>navigate("/"))
    }
    return<>
    <h3>Welcome And Enter the details to add the users</h3>
    <form action="">
        <label htmlFor="">UserName</label>
        <input type="text" name="username" placeholder="Enter Username" onChange={change}/><br/>
        <input type="email" name="email" placeholder="Enter Email" onChange={change}/><br/>
        <input type="text" name="name" placeholder="Enter name" onChange={change}/>
        <button onClick={sendUsers}>Submit</button>
    </form>
    </>
}