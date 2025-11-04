import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./GetUsers.css";

export let GetUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:2000/users").then((res) => setUsers(res.data));
  });

  function deletes(id)
  {
    console.log(id);
    axios.delete(`http://localhost:2000/users/${id}`)
    .then(res=>console.log(res.data))
    
  }
  return (
    <div className="crud-container">
      <h1>Welcome to CRUD Operations</h1>
      <Link to="/add"> <button className="add-btn">Add +</button></Link>
      <div className="card-container">
        {users.map((res) => (
          <div key={res.id} className="user-card">
            <div className="card-header">
              <h2>{res.name}</h2>
              <p>@{res.username}</p>
            </div>
            <div className="card-body">
              <p><strong>ID:</strong> {res.id}</p>
              <p><strong>Email:</strong> {res.email}</p>
            </div>
            <div className="card-footer">
              <button className="edit-btn">Edit</button>
              <button className="delete-btn" onClick={()=>deletes(`${res.id}`)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
