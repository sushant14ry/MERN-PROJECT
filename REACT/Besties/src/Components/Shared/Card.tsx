import { FC, ReactElement, ReactNode } from "react";

interface CardInterface {
  children?: ReactNode;
  title?: ReactNode;
  footer?: ReactElement;
  divider?:boolean
  key?: string | number
  noPadding?:boolean
}


const Card : FC<CardInterface> = ({
  noPadding=false,
  children,
  title,
  footer,
  divider=false,
  key=0,

}) => {
  return (
    <div key={key} className={`shadow-lg bg-white ${noPadding ? '' :'px-5 py-4'} rounded border border-gray-100 space-y-2`}>
      {
        title && 
        <h1 className="text-lg font-semibold capitalize">{title}</h1>

      }
      {
        divider && 
        <div className="border-b border-b-gray-100 -mx-5 my-4 " />
      }

      {
        children &&
        <div className="text-gray-500">{children}</div>
      }
      
      {footer && (
        <div className="mt-3">
          <h1>{footer}</h1>
        </div>
      )}
    </div>
  );
}

export default Card;
