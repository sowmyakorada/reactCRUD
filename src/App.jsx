import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { GetUsers } from "./pages/GetUSers";
import { AddUsers } from "./pages/AddUsers";
import { UpdateUsers } from "./pages/UpdateUsers";
import { Error } from "./pages/Error";
import { PictureSearching } from "./pages/PictureSearching";
import axios from "axios";
import { Pagination,Pagination2 } from "./Pagination";
import { SearchWeather } from "./SearchWeather";
export const App=()=>{

  // useEffect(()=>{
  //   axios.get("https:/api.github.com/users").then(res=>console.log(res.data))
  // })
  return<>
  {/* <BrowserRouter>
  <Routes>
    <Route path="/" element={<GetUsers/>}/>
    <Route path="/add" element={<AddUsers/>}/>
    <Route path="/update/:id" element={<UpdateUsers/>} />
    <Route path="*"  element={<Navigate to="/pageNotFound"/>}/>
    <Route path="/pageNotFound" element={<Error/>}/>
  </Routes>
  </BrowserRouter> */}
  {/* <PictureSearching/> */}
  {/* <Pagination/> */}
  {/* <Pagination2/> */}
  <SearchWeather/>
  </>
}