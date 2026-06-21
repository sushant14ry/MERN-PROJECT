

import type { FC } from "react";

const SmallButtonModel = {
  primary:
    "bg-blue-500 hover:bg-blue-600 rounded font-medium text-white px-3 py-1 text-sm",
  secondary:
    "bg-indigo-500 hover:bg-indigo-600 rounded font-medium text-white px-3 py-1 text-sm",
  danger:
    "bg-rose-500 hover:bg-rose-600 rounded font-medium text-white px-3 py-1 text-sm",
  warning:
    "bg-amber-500 hover:bg-amber-600 rounded font-medium text-white px-3 py-1 text-sm",
  dark:
    "bg-zinc-500 hover:bg-zinc-600 rounded font-medium text-white px-3 py-1 text-sm",
  success:
    "bg-green-500 hover:bg-green-600 rounded font-medium text-white px-3 py-1 text-sm",
  info:
    "bg-cyan-500 hover:bg-cyan-600 rounded font-medium text-white px-3 py-1 text-sm",
  bug:
    "bg-pink-500 hover:bg-pink-600 rounded font-medium text-white px-3 py-1 text-sm",
};
interface SmallButtonInterface{
    children?: string;
    type?:"primary" | "secondary" | "danger" | "warning" | "dark" | "success" | "info" | "bug";
    onClick?: () => void
    icon?: string,
    key?: string | number
    loading?: boolean
}

const SmallButton:FC<SmallButtonInterface> = ({ children=null,key=0, type = "primary", onClick, icon,loading=false }) => {
  if(loading)
  return (
    <button disabled className="text-gray-400 border border-gray-300 px-3 py-1">
      <i className="fa fa-spinner fa-spin mr-2"></i>
        Processing...
    </button>
  )
  
  return (
    <button key={key} onClick={onClick} className={SmallButtonModel[type]}>
      <i className={`ri-${icon} mr-1`}></i>
      {children}
    </button>
  );
};

export default SmallButton;
