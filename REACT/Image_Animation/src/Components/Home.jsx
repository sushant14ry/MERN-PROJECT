import { useState } from "react";

export const Home = () => {
  const [formvalue, setformvalue] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const input = e.target;
    const name = input.name;
    const value = input.value;

    setformvalue({
      ...formvalue,
      [name]: value,
    });
  };

  const SingUpHandle = (e) => {
    e.preventDefault();
    console.log(formvalue);
  };
  return (
    <div className="bg-gray-100 h-screen flex items-center justify-center">
      <div className="bg-white p-12 rounded w-[450px] shadow-lg">
        <p className="text-3xl font-semibold mb-6 text-center">Register Now</p>
        <form className="flex flex-col gap-6" onSubmit={SingUpHandle}>
          <input
            type="text"
            className="border border-gray-300 rounded p-3"
            onChange={handleChange}
            placeholder="Enter Name"
            name="fullname"
          />

          <input
            type="emailemailtext"
            className="border border-gray-300 rounded p-3"
            onChange={handleChange}
            placeholder="Enter Email"
            name="email"
          />

          <input
            type="password"
            className="border border-gray-300 rounded p-3"
            onChange={handleChange}
            placeholder="Enter Password"
            name="password"
          />
          <button className="bg-green-500 px-8 py-3 text-white rounded">
            Sing Up
          </button>
        </form>
      </div>
    </div>
  );
};
