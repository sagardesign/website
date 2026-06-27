"use client";

import React from "react";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function TextField({ label, id, ...props }: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label htmlFor={id} className="font-mono text-[9px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="w-full px-4 py-3 rounded-xl bg-transparent border border-neutral-300 dark:border-neutral-800 focus:border-neutral-900 dark:focus:border-white outline-none text-neutral-900 dark:text-white text-sm transition-all duration-300 shadow-inner"
      />
    </div>
  );
}
