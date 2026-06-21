// 1; // Object Destructuring

// const {
//   address: {
//     product: { rating, price },
//   },
// } = {
//   name: "sushant",
//   roll: 12,
//   subject: "maths",
//   address: {
//     city: "ktm",
//     state: "bagmati",
//     country: "Nepal",
//     product: {
//       rating: 4,
//       price: 500,
//     },
//   },
// };

// // console.log(city, state);

// console.log(rating, price);

// 2. // Array Destructuring
// const [x, y] = ["sushant", "prashant"];
// console.log(y);

// const [type, token] = ["Bearer", "askjhfdjksabdfbshfbhj"];

// console.log(type);
// console.log(token);

// 3. // template Literal

// const converter = (str) => {
//   return str.toUpperCase();
// };

// const names = "sushant chaudhary";
// const clase = 4;
// // const result = "My name is " + names + " i read in class " + clase;
// const result = `My name is ${names} i read in class ${clase * 2}`;
// console.log(result);

// console.log(
//   //   `My name is ${names} and i read in class ${clase} my converter is ${converter()}`,

//   `My name is ${converter(names)} and i read in class ${clase}}`,
// );

// 4. Array related Function

// const products = [
//   {
//     id: 1,
//     name: "Laptop",
//     price: 800,
//     category: "Electronics",
//   },
//   {
//     id: 2,
//     name: "Smartphone",
//     price: 500,
//     category: "Electronics",
//   },
//   {
//     id: 3,
//     name: "Headphones",
//     price: 120,
//     category: "Accessories",
//   },
//   {
//     id: 4,
//     name: "Keyboard",
//     price: 60,
//     category: "Accessories",
//   },
//   {
//     id: 5,
//     name: "Mouse",
//     price: 40,
//     category: "Accessories",
//   },
// ];

// const result = products.filter((item) => {
//   return item.price < 500;
// });

// console.log(result);

// 5. Spread Operator
// => join 2 arrays or join 2 object

// Array
// const first = ["sushant", "prashant"];
// const second = ["pradip", "santosh"];
// const result = [...first, ...second];

// console.log(result);

// const first = {
//   title: "red Shirt",
//   des: "Hello",
// };
// const second = {
//   price: 500,
//   discount: 30,
// };

// const result = {
//   ...first,
//   ...second,
// };

// console.log(result);

// 6.. Map

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 800,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 500,
    category: "Electronics",
  },
  {
    id: 3,
    name: "Headphones",
    price: 120,
    category: "Accessories",
  },
  {
    id: 4,
    name: "Keyboard",
    price: 60,
    category: "Accessories",
  },
  {
    id: 5,
    name: "Mouse",
    price: 40,
    category: "Accessories",
  },
];

const x = products.map((item) => {
  return {
    ...item,
    name: item.name.toUpperCase(),
    rating: 4,
    stock: 5,
  };
});

console.log(x);
