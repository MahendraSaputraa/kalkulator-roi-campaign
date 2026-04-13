import React from "react";
import { Input } from "@/components/ui/input";

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
}

export default function TextInput({
  label,
  className,
  name,
  ...props
}: TextInputProps) {
  return (
    <div className="w-full space-y-3 font-sans">
      {label && (
        <label
          htmlFor={name}
          className="text-[15px] font-bold text-slate-800 block"
        >
          {label}
        </label>
      )}

      <Input
        id={name}
        className={`h-[46px] rounded-[14px] border-slate-200 text-[15px] text-slate-800 font-medium focus-visible:ring-[#5c56e5]/20 focus-visible:border-[#5c56e5] ${className || ""}`}
        {...props}
      />
    </div>
  );
}
