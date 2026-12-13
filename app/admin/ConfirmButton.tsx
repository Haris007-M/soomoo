"use client";

import type { ReactNode } from "react";

// A submit button that asks "are you sure?" first. Used for deletes.
export default function ConfirmButton({ message, className, children, label }: { message: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <button
      className={className}
      aria-label={label}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
