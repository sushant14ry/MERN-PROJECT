import React, { useEffect, useState } from "react";
import "animate.css";
import "remixicon/fonts/remixicon.css";

function UseEFF() {
  const [open, setopen] = useState(false);
  const [dialog, setdialog] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setopen(true);
    }, 5000);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setdialog(true);
    }, 10000);
  }, []);
  return (
    <div className="w-6/12 mx-auto py-16 space-y-8">
      {open && (
        <div className="flex justify-between gap-2 text-lg bg-green-400 py-3 px-4 rounded shadow animate_animated animate-pulse">
          <div>
            <strong>Success !</strong> Your Create Operation is Successfully
            performed
          </div>
          <button className="text-white" onClick={() => setopen(false)}>
            <i className="ri-close-circle-fill"></i>
          </button>
        </div>
      )}
      <div className="flex flex-start gap-6">
        <button
          onClick={() => setopen(!open)}
          className="bg-violet-600 text-white px-8 py-2 rounded font-medium"
        >
          Toggle Message
        </button>
        <button
          onClick={() => setdialog(!dialog)}
          className="bg-violet-600 text-white px-8 py-2 rounded font-medium"
        >
          Toggle Dialog
        </button>
      </div>

      {dialog && (
        <div className="animate_faster animate_animate animate-fadeIn fixed w-full h-full bg-zinc-900 top-0 left-0">
          <div className="bg-white w-10/12 mx-auto my-[60px] border border-gray-300 p-8 shadow-xl rounded-xl relative animate_animated animate-bounceIn">
            <h1 className="text-xl font-semibold mb-2">Privacy Policy</h1>
            <p className="text-gray-600">
              Slim-fitting style, contrast raglan long sleeve, three-button
              henley placket, light weight & soft fabric for breathable and
              comfortable wearing.
            </p>
            <button
              className="absolute top-3 right-3"
              onClick={() => setdialog(false)}
            >
              <i className="ri-close-circle-fill"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UseEFF;
