import type { FC } from "react";

interface ErrorInterface{
    message:string
}

const Error:FC<ErrorInterface> = ({message}) => {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-300 animate__animated fadeIn">
        <i className="ri-error-warning-line text-2xl text-red-600 shrink-0"></i>
        <div className="flex-1">
            <h3 className="font-semibold text-red-700">Something went Wrong</h3>
            <p className="text-sm mt-1">{message}</p>
        </div>
    </div>
  );
};

export default Error
