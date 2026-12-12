"use client";

import React from "react";

interface BirthDateInputProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function BirthDateInput({
  value,
  onChange,
  className = "w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-rose-500",
}: BirthDateInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 8);

    let formatted = digits;
    if (digits.length > 6) {
      formatted = `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
    } else if (digits.length > 4) {
      formatted = `${digits.slice(0, 4)}-${digits.slice(4)}`;
    }

    onChange(formatted);
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={10}
      required
      placeholder="예: 19960918 (숫자 8자리)"
      pattern="^(19|20)\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$"
      title="생년월일 숫자 8자리를 정확히 입력해 주세요. (예: 19960918)"
      value={value}
      onChange={handleChange}
      className={className}
    />
  );
}