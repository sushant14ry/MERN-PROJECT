import React, { type FC } from "react";

interface InputInterface {
  name: string;
  placeholder?: string;
  type?: string;
  key?: string | number
}

const Input:FC<InputInterface> = ({key=0, name, placeholder, type = "text" }) =>{
  return (
      <input 
      key={key}
        type={type}
        name={name}
        className="border border-gray-300 w-full p-2"
        placeholder={placeholder}
      />
  );
}

export default Input;
