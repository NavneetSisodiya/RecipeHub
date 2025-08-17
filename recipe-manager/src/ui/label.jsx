import React from "react";
import clsx from "clsx";

export const Label = ({ htmlFor, className, children, ...props }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={clsx("text-sm font-medium text-gray-700", className)}
      {...props}
    >
      {children}
    </label>
  );
};
