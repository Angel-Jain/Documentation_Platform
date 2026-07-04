import React from 'react'
import { X, PenTool, ClipboardList } from 'lucide-react'

export default function DiagramTypeModal({ onClose, onSelect }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-[400px] p-6 relative flex flex-col items-center">
        <h2 className="text-xl font-bold text-[#172B4D] mb-6">Choose Diagram Type</h2>

        <div className="space-y-4 w-full">
          <button 
            onClick={() => onSelect('scratch')}
            className="w-full flex flex-col items-center justify-center border border-gray-200 rounded-lg p-5 hover:border-[#0052CC] hover:bg-blue-50/50 transition-all group"
          >
            <div className="flex items-center space-x-2 text-[#42526E] group-hover:text-[#0052CC] font-bold text-base mb-1">
              <PenTool size={18} />
              <span>Create From Scratch</span>
            </div>
            <div className="text-gray-500 text-xs">Create custom diagrams and architectures</div>
          </button>

          <button 
            onClick={() => onSelect('template')}
            className="w-full flex flex-col items-center justify-center border border-gray-200 rounded-lg p-5 hover:border-[#0052CC] hover:bg-blue-50/50 transition-all group"
          >
            <div className="flex items-center space-x-2 text-[#42526E] group-hover:text-[#0052CC] font-bold text-base mb-1">
              <ClipboardList size={18} />
              <span>Use Templates</span>
            </div>
            <div className="text-gray-500 text-xs">Start with mind maps, flowcharts and more</div>
          </button>
        </div>

        <button 
          onClick={onClose}
          className="mt-6 w-full py-2.5 bg-[#F4F5F7] hover:bg-[#EBECF0] text-[#42526E] font-medium rounded-lg transition-colors text-sm"
        >
          Close
        </button>
      </div>
    </div>
  )
}
