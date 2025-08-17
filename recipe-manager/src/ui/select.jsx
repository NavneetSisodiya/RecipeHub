import React, { useState } from "react";
import clsx from "clsx";

export const Select = ({ value, onValueChange, children }) => {
  return (
    <div className="relative inline-block w-full">{children}</div>
  );
};

export const SelectTrigger = ({ onClick, children }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full border rounded-md px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    >
      {children}
    </button>
  );
};

export const SelectValue = ({ placeholder, value }) => {
  return <span>{value || placeholder}</span>;
};

export const SelectContent = ({ children, open }) => {
  if (!open) return null;
  return (
    <div className="absolute z-10 mt-1 w-full bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
      {children}
    </div>
  );
};

export const SelectItem = ({ value, onSelect, children }) => {
  return (
    <div
      onClick={() => onSelect(value)}
      className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm"
    >
      {children}
    </div>
  );
};
