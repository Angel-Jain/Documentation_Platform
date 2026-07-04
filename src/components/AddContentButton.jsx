import React from 'react'
import { Plus } from 'lucide-react'

export default function AddContentButton({ onClick, isOpen }) {
  return (
    <div className="relative w-full">
      <button 
        onClick={onClick}
        className={`w-full flex items-center justify-start space-x-2 border border-gray-200 bg-white shadow-sm hover:shadow-md px-6 py-3 rounded-xl transition-all group ${isOpen ? 'text-[#0052CC] ring-2 ring-[#0052CC]/20' : 'text-gray-600'}`}
      >
        <Plus className={`transition-transform duration-200 ${isOpen ? 'rotate-45 text-[#0052CC]' : 'text-[#0052CC] group-hover:scale-110'}`} size={20} />
        <span className="font-medium text-[#42526E]">
          {isOpen ? 'Close Toolbar' : 'Add Content'}
        </span>
      </button>
    </div>
  )
}
