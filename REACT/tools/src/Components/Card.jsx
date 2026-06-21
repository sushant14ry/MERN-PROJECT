import React from "react";

function Card({
  children = "Your Content goes here",
  title = "Title",
  footer,
}) {
  return (
    <div className="shadow-lg bg-white p-8 rounded border border-gray-100 space-y-2">
      <h1 className="text-lg font-semibold">{title}</h1>
      <div className="text-gray-500">{children}</div>
      {footer && (
        <div className="mt-3">
          <h1>{footer}</h1>
        </div>
      )}
    </div>
  );
}

export default Card;
