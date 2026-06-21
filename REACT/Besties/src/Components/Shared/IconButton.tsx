import type { FC } from "react";

const IconButtonModel = {
  primary:
    "bg-blue-50 hover:bg-blue-500 hover:text-white rounded font-medium text-blue-600 w-9 h-9 flex items-center justify-center",
  secondary:
    "bg-indigo-50 hover:bg-indigo-500 hover:text-white rounded font-medium text-indigo-600 w-9 h-9 flex items-center justify-center",
  danger:
    "bg-rose-50 hover:bg-rose-500 hover:text-white rounded font-medium text-rose-600 w-9 h-9 flex items-center justify-center ",
  warning:
    "bg-amber-50 hover:bg-amber-500 hover:text-white rounded font-medium text-amber-600 w-9 h-9 flex items-center justify-center",
  dark: "bg-zinc-50 hover:bg-zinc-500 hover:text-white rounded font-medium text-zinc-600 w-9 h-9 flex items-center justify-center",
  success:
    "bg-green-50 hover:bg-green-500 hover:text-white rounded font-medium text-green-600 w-9 h-9 flex items-center justify-center",
  info: "bg-cyan-50 hover:bg-cyan-500 hover:text-white rounded font-medium text-cyan-600 w-9 h-9 flex items-center justify-center",
  bug: "bg-pink-50 hover:bg-pink-500 hover:text-white rounded font-medium text-pink-600 w-9 h-9 flex items-center justify-center",
};

interface IconButtonInterface{
    type?:"primary" | "secondary" | "danger" | "warning" | "dark" | "success" | "info" | "bug";
    onClick?: () => void
    icon: string,
    key?: string | number
}

const IconButton:FC<IconButtonInterface> = ({key=0, type = "primary", onClick, icon }) => {
  return (
    <button key={key} onClick={onClick} className={IconButtonModel[type]}>
      <i className={`ri-${icon} text-base`}></i>
    </button>
  );
};

export default IconButton;
