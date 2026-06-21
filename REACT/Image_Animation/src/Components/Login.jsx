import React from "react";

function Login() {
  const data = [
    {
      id: 1,
      name: "Laptop",
      price: 850,
      category: "Electronics",
      stock: 25,
    },
    {
      id: 2,
      name: "Smartphone",
      price: 600,
      category: "Electronics",
      stock: 40,
    },
    {
      id: 3,
      name: "Headphones",
      price: 120,
      category: "Accessories",
      stock: 60,
    },
    {
      id: 4,
      name: "Keyboard",
      price: 45,
      category: "Accessories",
      stock: 50,
    },
    {
      id: 5,
      name: "Mouse",
      price: 25,
      category: "Accessories",
      stock: 70,
    },
    {
      id: 6,
      name: "Monitor",
      price: 220,
      category: "Electronics",
      stock: 30,
    },
    {
      id: 7,
      name: "Tablet",
      price: 350,
      category: "Electronics",
      stock: 20,
    },
    {
      id: 8,
      name: "Smartwatch",
      price: 180,
      category: "Wearable",
      stock: 35,
    },
    {
      id: 9,
      name: "Bluetooth Speaker",
      price: 90,
      category: "Audio",
      stock: 45,
    },
    {
      id: 10,
      name: "Webcam",
      price: 75,
      category: "Accessories",
      stock: 28,
    },
    {
      id: 11,
      name: "External Hard Drive",
      price: 130,
      category: "Storage",
      stock: 32,
    },
    {
      id: 12,
      name: "USB Flash Drive",
      price: 20,
      category: "Storage",
      stock: 100,
    },
  ];

  return (
    <div className="p-16 md:grid grid-cols-4 sm:grid-cols-2 gap-8 space-y-5">
      {data.map((item, index) => {
        return (
          <div
            key={index}
            className="bg-white border border-gray-300 rounded-lg p-8 space-y-3"
          >
            <h1>{item.name}</h1>
            <div className="bg-green-500 text-white  rounded px-2 py-2 w-fit ">
              {item.category}
            </div>
            <p>Rs. {item.price}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Login;
