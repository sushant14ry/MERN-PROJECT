import React, { useState, useEffect } from "react";
import axios from "axios";

function APIstor() {
  const [products, setproducts] = useState([]);

  const fetchdata = async () => {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    setproducts(data);
    console.log(data);
  };

  useEffect(() => {
    fetchdata();
  }, []);
  return (
    <div className="10/12 mx-auto py-16">
      <button
        onClick={fetchdata}
        className="bg-violet-600 text-white font-medium px-8 py-2 rounded mb-6"
      >
        Fetch Data
      </button>
      <br></br>
      <div className="grid md:grid-cols-4 grid-cols-2 gap-8">
        {products.map((item, index) => {
          return (
            <div
              key={index}
              className="border border-gray-300 rounded-lg p-8 shadow-lg"
            >
              <img src={item.image} className="w-full h-[220px] object-cover" />
              <h1 className="text-lg font-semibold">{item.title}</h1>
              <p className="text-xl font-semibold my-2 text-gray-600">
                {item.category}
              </p>
              <p className="text-gray-600 mt-4">Rs. {item.price} </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default APIstor;
