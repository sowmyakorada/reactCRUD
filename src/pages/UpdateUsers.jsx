import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"

export const UpdateUsers=()=>{
    // let params = useParams();
    // let paramsId = params.id;
    // console.log(paramsId);
    let {id} =useParams();
    // console.log(id);
    let [values,setValues]=useState({name:"",username:"",email:""});
    let change=(e)=>{
        setValues ({...values,[e.target.name]:e.target.value});
    }
    // console.log(values);
    useEffect(()=>{
        axios.get(`http://localhost:2000/users/${id}`)
        .then(res=>setValues(res.data))
    },[]);
    let navigate =useNavigate();
    function updateUser(e){
        e.preventDefault();
        axios.put(`http://localhost:2000/users/${id}`,values)
        .then(()=>navigate("/")) 
    }
    return(
        <div>
            <h1>Update Users Page</h1>
            {/* <h2>Updating User ID: {paramsId}</h2> */}
            <form>
                <input type="text" placeholder="Enter Your Name" name="name" onChange={change} value= {values.name}/><br/>
                <input type="text" placeholder="Username" name="username" onChange={change} value ={values.username}/><br/>
                <input type="email" placeholder="Email" name="email" onChange={change} value={values.email}/><br/>
                <button type="submit" onClick={updateUser}>Update User</button>
            </form>
        </div>
    )
}