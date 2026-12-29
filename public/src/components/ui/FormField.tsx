import React from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

interface InputFieldProps extends BaseFieldProps {
  type?: "text" | "email";
  placeholder?: string;
  multiline?: false;
}

interface TextareaFieldProps extends BaseFieldProps {
  placeholder?: string;
  rows?: number;
  multiline: true;
}

export function FormField(props: InputFieldProps | TextareaFieldProps) {
  const baseClass =
    "w-full px-3.5 py-2.5 rounded-xl border bg-cream/60 text-sm text-stone-900 focus:outline-none focus:bg-white transition-colors " +
    (props.error
      ? "border-blush-500 focus:border-blush-600"
      : "border-stone-200 focus:border-blush-400");

  return (
    <div>
      <label htmlFor={props.id} className="block text-xs font-semibold text-stone-700 mb-1.5">
        {props.label}
      </label>
      {props.multiline ? (
        <textarea
          id={props.id}
          rows={props.rows ?? 3}
          placeholder={props.placeholder}
          className={baseClass}
          {...props.registration}
        />
      ) : (
        <input
          id={props.id}
          type={props.type ?? "text"}
          placeholder={props.placeholder}
          className={baseClass}
          {...props.registration}
        />
      )}
      {props.error && (
        <p className="mt-1 text-xs font-medium text-blush-600">{props.error}</p>
      )}
    </div>
  );
}
