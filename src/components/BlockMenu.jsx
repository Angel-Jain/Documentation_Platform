import React, { useState, useRef, useEffect } from 'react'
import { Plus, Type, Image as ImageIcon, Table as TableIcon, PenTool } from 'lucide-react'

export default function BlockMenu({ onSelect }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [menuRef])

  const handleSelect = (type) => {
    onSelect(type)
    setIsOpen(false)
  }

  return (
    <div className="relative my-4" ref={menuRef}>
      <div className="flex items-center opacity-0 hover:opacity-100 transition-opacity absolute -left-12 top-0 h-full">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded-md hover:bg-muted text-gray-500 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center text-gray-500 hover:bg-muted/50 cursor-text transition-colors" onClick={() => setIsOpen(true)}>
        Click to add content or use the + button
      </div>

      {isOpen && (
        <div className="absolute top-14 left-0 w-64 bg-white border border-border rounded-lg shadow-xl overflow-hidden z-20">
          <div className="p-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Add Content</div>
            <button onClick={() => handleSelect('text')} className="w-full flex items-center space-x-3 px-2 py-2 hover:bg-muted rounded-md text-left transition-colors">
              <div className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center bg-white"><Type size={16} /></div>
              <div>
                <div className="font-medium text-sm text-foreground">Text</div>
                <div className="text-xs text-gray-500">Start writing with plain text.</div>
              </div>
            </button>
            <button onClick={() => handleSelect('diagram')} className="w-full flex items-center space-x-3 px-2 py-2 hover:bg-muted rounded-md text-left transition-colors">
              <div className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center bg-white"><PenTool size={16} /></div>
              <div>
                <div className="font-medium text-sm text-foreground">Diagram</div>
                <div className="text-xs text-gray-500">Whiteboard or template diagram.</div>
              </div>
            </button>
            <button onClick={() => handleSelect('media')} className="w-full flex items-center space-x-3 px-2 py-2 hover:bg-muted rounded-md text-left transition-colors">
              <div className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center bg-white"><ImageIcon size={16} /></div>
              <div>
                <div className="font-medium text-sm text-foreground">Media Gallery</div>
                <div className="text-xs text-gray-500">Upload images, videos, PDFs.</div>
              </div>
            </button>
            <button onClick={() => handleSelect('table')} className="w-full flex items-center space-x-3 px-2 py-2 hover:bg-muted rounded-md text-left transition-colors">
              <div className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center bg-white"><TableIcon size={16} /></div>
              <div>
                <div className="font-medium text-sm text-foreground">Table</div>
                <div className="text-xs text-gray-500">Insert a standalone table.</div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
