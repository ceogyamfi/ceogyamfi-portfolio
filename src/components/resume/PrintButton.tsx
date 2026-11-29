"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-[10px] bg-blue-500 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
    >
      <Printer size={15} /> Print / Save as PDF
    </button>
  );
}
