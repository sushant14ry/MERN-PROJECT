import React from "react";

function Form({ children, onValue }) {
  const getValue = (e) => {
    e.preventDefault();
    const form = e.target;
    const inputs = form.getElementsByTagName("input");
    const formdata = {};
    for (let input of inputs) {
      const key = input.name;
      const value = input.value;

      formdata[key] = value;
    }

    onValue(formdata);
    console.log(formdata);
  };
  return <form onSubmit={getValue}>{children}</form>;
}

export default Form;
