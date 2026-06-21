import type { FC } from "react";

const ButtonModel = {
  primary:
    "bg-blue-500 hover:bg-blue-600 rounded font-medium text-white px-6 py-2",
  secondary:
    "bg-indigo-500 hover:bg-indigo-600 rounded font-medium text-white px-6 py-2",
  danger:
    "bg-rose-500 hover:bg-rose-600 rounded font-medium text-white px-6 py-2",
  warning:
    "bg-amber-500 hover:bg-amber-600 rounded font-medium text-white px-6 py-2",
  dark: "bg-zinc-500 hover:bg-zinc-600 rounded font-medium text-white px-6 py-2",
  success:
    "bg-green-500 hover:bg-green-600 rounded font-medium text-white px-6 py-2",
  info: "bg-cyan-500 hover:bg-cyan-600 rounded font-medium text-white px-6 py-2",
  bug: "bg-pink-500 hover:bg-pink-600 rounded font-medium text-white px-6 py-2",
};

interface ButtonInterface{
    children?: string;
    type?:"primary" | "secondary" | "danger" | "warning" | "dark" | "success" | "info" | "bug";
    onClick?: () => void
    icon?: string,
    key?: string | number
    loading?: boolean
}

const Button:FC<ButtonInterface> = ({ children=null,key=0, type = "primary", onClick, icon,loading=false }) => {
  if(loading)
  return (
    <button disabled className="text-gray-400 border border-gray-300 px-3 py-1">
      <i className="fa fa-spinner fa-spin mr-2"></i>
        Processing...
    </button>
  )
  
  return (
    <button key={key} onClick={onClick} className={ButtonModel[type]}>
      <i className={`ri-${icon} mr-1`}></i>
      {children}
    </button>
  );
};

export default Button;
