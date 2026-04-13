import React, { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";

interface SliderInputProps {
  label?: string;
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  isSliderActive?: boolean;
}

export default function SliderInput({
  label = "Label",
  value,
  onChange,
  min = 0,
  max = 1000000,
  step = 1000,
  isSliderActive = true,
}: SliderInputProps) {
  const [internalValue, setInternalValue] = useState<number | "">(value ?? 0);

  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleSliderChange = (newValues: number[]) => {
    const val = newValues[0];
    if (typeof val !== "number" || isNaN(val)) return;
    const clamped = Math.min(Math.max(val, min), max);
    setInternalValue(clamped);
    if (onChange) onChange(clamped);
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "") {
      setInternalValue("");
      return;
    }

    const val = parseInt(e.target.value.replace(/\D/g, ""), 10);
    if (!isNaN(val)) {
      setInternalValue(val);
      if (onChange) onChange(val);
    }
  };

  const handleInputBlur = () => {
    let val = typeof internalValue === "number" ? internalValue : min;

    if (val < min) val = min;
    else if (val > max) val = max;

    setInternalValue(val);
    if (onChange) onChange(val);
  };

  return (
    <div className="w-full space-y-4 font-sans">
      <div className="flex justify-between items-center">
        <label className="text-[15px] font-bold text-slate-800">{label}</label>
        <span className="text-[15px] font-bold text-[#5c56e5]">
          {formatCurrency(internalValue)}
        </span>
      </div>

      {isSliderActive && (
        <Slider
          value={[
            Number.isFinite(internalValue as number)
              ? (internalValue as number)
              : min,
          ]}
          min={min}
          max={max}
          step={step}
          onValueChange={handleSliderChange}
          className="[&_[role=slider]]:border-[#5c56e5] [&_[role=slider]]:focus-visible:ring-[#5c56e5]/20 [&_.bg-primary]:bg-[#5c56e5]"
        />
      )}

      <Input
        type="text"
        inputMode="numeric"
        value={internalValue}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        className="h-[46px] rounded-[14px] border-slate-200 text-[15px] text-slate-800 font-medium focus-visible:ring-[#5c56e5]/20 focus-visible:border-[#5c56e5]"
      />
    </div>
  );
}
