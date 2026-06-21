import { FC } from "react";

interface DrawerInterface {
  children?: string;
  title?: string;
  open?: boolean;
  close?: () => void;
  key?: string | number
}

const Drawer:FC<DrawerInterface> = ({
  children = "Your content goes here",
  title = "Drawer Title",
  open = true,
  close,
  key=0
}) =>{
  return (
    <>
      <div
        className="shadow-2xl fixed top-0 w-6/12 h-full overflow-auto p-8 z-50 bg-white"
        style={{
          right: open ? 0 : "-50%",
          transition: "0.3s",
        }}
        key={key}
      >
        <h1 className="text-lg font-semibold">{title}</h1>
        <div className="border-b border-gray-100 -mx-8 my-2 " />
        <div className="text-gray-500">{children}</div>
        <button className="absolute top-6 right-6" onClick={close}>
          <i className="ri-close-circle-fill mr-1"></i>
        </button>
      </div>
    </>
  );
}

export default Drawer;
