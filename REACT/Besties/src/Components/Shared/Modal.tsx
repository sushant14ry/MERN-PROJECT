import React, { type FC } from "react";

interface ModalInterface{
  children?: string
  title?: string
  open?: boolean
  onclose?: () => void
  key?: string | number
}

const Modal:FC<ModalInterface> = ({
  children = "Your content goes here",
  title,
  open = "true",
  onclose,
  key=0
}) => {
  return (
    <>
      {open && (
        <div key={key}
          className="h-screen flex items-center justify-center bg-black bg-opacity-50 fixed top-0 left-0 w-full z-50 animate__animated animate__fadeIn animate__faster"
          style={{
            background: "rgba(0,0,0,0.8)",
          }}
        >
          <div className="bg-white border border-gray-100 shadow px-5 py-4 rounded-lg w-4/12 relative animate__animated animate__pulse ">
            <h1 className="text-lg font-semibold">{title}</h1>
            <div className="text-gray-500">{children}</div>
            <button
              className="absolute top-2 right-2 text-gray-500"
              onClick={onclose}
            >
              <i className="ri-close-circle-fill text-zinc-600"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Modal;
