'use client'
import { Download } from 'lucide-react'

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print flex items-center gap-2 rounded-full border border-fg/30 px-5 py-3 text-[14px] font-medium transition-colors hover:border-fg"
    >
      <Download size={16} aria-hidden="true" />
      Save as PDF
    </button>
  )
}
