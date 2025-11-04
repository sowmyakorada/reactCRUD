import axios from "axios";
import { useEffect, useState } from "react";
import "./GetUsers.css"; // 👈 we'll create this CSS file

export let PictureSearching = () => {
  let [products, setProducts] = useState([]);
  let [pictures, setPictures] = useState([]);
  let [changePro, setChangePro] = useState("");
  let [changePic, setChangePic] = useState("");

  let searchProducts = (e) => {
    setChangePro(e.target.value);
  };

  let searchPictures = (e) => {
    setChangePic(e.target.value);
  };

  useEffect(() => {
    // Fetch all products once
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));

    // Fetch pictures whenever changePic changes
    axios
      .get(
        `https://pixabay.com/api/?key=51541201-13850592a8226154890254a8d&q=${changePic}&image_type=photo&pretty=true`
      )
      .then((res) => setPictures(res.data.hits))
      .catch((err) => console.log(err));
  }, [changePic]);

  return (
    <>
      <h1>Products Searching...</h1>
      <input
        type="text"
        placeholder="Enter product"
        onChange={searchProducts}
      />

      {products
        .filter((res) =>
          res.title.toLowerCase().includes(changePro.toLowerCase())
        )
        .map((res) => (
          <p key={res.id}>{res.title}</p>
        ))}

      <h1 style={{ textAlign: "center" }}>Picture Searching Page</h1>
      <input
        type="text"
        placeholder="Enter picture name"
        onChange={searchPictures}
      />
      <br />
      <br />

      {/* 🌸 Grid container for images */}
      <div className="image-grid">
        {pictures.map((res) => (
          <div className="image-card" key={res.id}>
            <img src={res.webformatURL} alt={res.tags} />
            <p className="caption">{res.tags}</p>
          </div>
        ))}
      </div>
    </>
  );
};
