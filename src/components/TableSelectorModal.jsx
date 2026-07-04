import React, { useState } from 'react'

export default function TableSelectorModal({ onClose, onSelect }) {
  const [hoveredPos, setHoveredPos] = useState({ r: 0, c: 0 })
  const MAX_ROWS = 10
  const MAX_COLS = 10

  const handleMouseMove = (r, c) => {
    setHoveredPos({ r, c })
  }

  const handleClick = (r, c) => {
    if (r > 0 && c > 0) {
      onSelect(r, c)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-transparent"></div>
      <div 
        className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 relative z-10"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex flex-col gap-[2px]" onMouseLeave={() => setHoveredPos({ r: 0, c: 0 })}>
          {Array.from({ length: MAX_ROWS }).map((_, rowIndex) => {
            const r = rowIndex + 1
            return (
              <div key={r} className="flex gap-[2px]">
                {Array.from({ length: MAX_COLS }).map((_, colIndex) => {
                  const c = colIndex + 1
                  const isHighlighted = r <= hoveredPos.r && c <= hoveredPos.c
                  return (
                    <div
                      key={c}
                      onMouseMove={() => handleMouseMove(r, c)}
                      onClick={() => handleClick(r, c)}
                      className={`w-4 h-4 rounded-[2px] border cursor-pointer transition-colors ${
                        isHighlighted 
                          ? 'bg-[#E6F0FF] border-[#0052CC]' 
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    ></div>
                  )
                })}
              </div>
            )
          })}
        </div>
        
        <div className="mt-3 text-center text-[#172B4D] font-medium text-lg h-6">
          {hoveredPos.r > 0 && hoveredPos.c > 0 ? `${hoveredPos.c} × ${hoveredPos.r}` : ''}
        </div>
      </div>
    </div>
  )
}
