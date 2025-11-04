import React, { useEffect, useState } from "react";
import { data } from "./data";
import axios from "axios";
import "./index.css"

export const Pagination = () => {
  let recordsPerPage = 10;
  let totalPages = Math.ceil(data.length / recordsPerPage);
  let [pages, setPages] = useState(1);

  function getRecords() {
    let firstIndex = (pages - 1) * recordsPerPage;
    let lastIndex = pages * recordsPerPage;
    return data.slice(firstIndex, lastIndex);
  }

  let prevPage = () => {
    if (pages > 1) {
      setPages((prev) => prev - 1);
    }
  };

  let nextPage = () => {
    if (pages < totalPages) {
      setPages((next) => next + 1);
    }
  };

  return (
    <div className="pagination-container">
      {getRecords().map((res) => (
        <p key={res.id}>{res.name}</p>
      ))}

      <div className="pagination-controls">
        <button disabled={pages === 1} onClick={prevPage}> Prev </button>
        <span className="page-info">
          {pages} of {totalPages}
        </span>
        <button disabled={pages === totalPages} onClick={nextPage}> Next </button>
      </div>
    </div>
  );
};


export let Pagination2 = ()=>{

    let [posts,setPosts] = useState([]);
    let [pages,setPages] = useState(1);
    let recordsPerPage = 10;
    let totalPages = Math.ceil(posts.length/recordsPerPage);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/posts")
        .then(res=>setPosts(res.data));
    },[])
    function getPosts(){
        let firstIndex = (pages-1)*recordsPerPage;
        let lastIndex = pages * recordsPerPage;
        return posts.slice(firstIndex,lastIndex);
    }

    let prevPost = ()=>{
        if(pages > 1)
        {
            setPages((prev)=>prev-1);
        }
    }

    let nextPost = ()=>{
        if(pages < totalPages)
        {
            setPages((next)=>next+1);
        }
    }
    return<>
    <h1>Posts</h1>
    <ol>
        {getPosts().map(res=><li key={res.id}>{res.title}</li>)}
        </ol>
    <button disabled={pages === 1} onClick={prevPost}>Prev</button>
    {pages} of {totalPages}
    <button disabled={pages===totalPages} onClick={nextPost}>Next</button>
    </>
}