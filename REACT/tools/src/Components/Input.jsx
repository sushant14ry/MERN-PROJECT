import React from "react";

function Input({ name, placeholder, type = "text" }) {
  return (
    <div>
      <input
        type={type}
        name={name}
        className="border border-gray-300 w-full p-2"
        placeholder={placeholder}
      />
    </div>
  );
}

export default Input;
