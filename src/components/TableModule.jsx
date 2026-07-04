import React, { useState } from 'react'
import { 
  Plus, Trash2, AlignLeft, AlignCenter, AlignRight, 
  Copy, ArrowUpToLine, ArrowDownToLine, ArrowLeftToLine, ArrowRightToLine, Palette,
  Type, Bold, Italic
} from 'lucide-react'

export default function TableModule({ initialRows = 3, initialCols = 3, onDuplicate, onDelete }) {
  const [data, setData] = useState(() => 
    Array.from({ length: initialRows }, () => 
      Array.from({ length: initialCols }, () => ({ 
        text: '', 
        align: 'left', 
        bgColor: 'transparent',
        textColor: '#172B4D',
        isBold: false,
        isItalic: false,
        fontSize: 16 // base text size
      }))
    )
  )
  const [activeCell, setActiveCell] = useState(null) // { r, c }

  const updateCell = (r, c, value) => {
    const newData = [...data]
    newData[r] = [...newData[r]]
    newData[r][c] = { ...newData[r][c], text: value }
    setData(newData)
  }

  const updateStyle = (key, value) => {
    if (!activeCell) return
    const newData = [...data]
    newData[activeCell.r] = [...newData[activeCell.r]]
    newData[activeCell.r][activeCell.c] = { ...newData[activeCell.r][activeCell.c], [key]: value }
    setData(newData)
  }

  const toggleStyle = (key) => {
    if (!activeCell) return
    const newData = [...data]
    newData[activeCell.r] = [...newData[activeCell.r]]
    newData[activeCell.r][activeCell.c] = { ...newData[activeCell.r][activeCell.c], [key]: !newData[activeCell.r][activeCell.c][key] }
    setData(newData)
  }

  const adjustFontSize = (delta) => {
    if (!activeCell) return
    const newData = [...data]
    newData[activeCell.r] = [...newData[activeCell.r]]
    const currentSize = newData[activeCell.r][activeCell.c].fontSize
    const newSize = Math.max(12, Math.min(32, currentSize + delta))
    newData[activeCell.r][activeCell.c] = { ...newData[activeCell.r][activeCell.c], fontSize: newSize }
    setData(newData)
  }

  const insertRow = (direction) => {
    if (!activeCell) return
    const newData = [...data]
    const targetIndex = direction === 'above' ? activeCell.r : activeCell.r + 1
    newData.splice(targetIndex, 0, Array(data[0].length).fill({ 
      text: '', align: 'left', bgColor: 'transparent', textColor: '#172B4D', isBold: false, isItalic: false, fontSize: 16 
    }))
    setData(newData)
    setActiveCell({ r: targetIndex, c: activeCell.c })
  }

  const insertCol = (direction) => {
    if (!activeCell) return
    const targetIndex = direction === 'left' ? activeCell.c : activeCell.c + 1
    const newData = data.map(row => {
      const newRow = [...row]
      newRow.splice(targetIndex, 0, { 
        text: '', align: 'left', bgColor: 'transparent', textColor: '#172B4D', isBold: false, isItalic: false, fontSize: 16 
      })
      return newRow
    })
    setData(newData)
    setActiveCell({ r: activeCell.r, c: targetIndex })
  }

  const removeRow = () => {
    if (!activeCell || data.length <= 1) return
    const newData = data.filter((_, i) => i !== activeCell.r)
    setData(newData)
    setActiveCell(null)
  }

  const removeCol = () => {
    if (!activeCell || data[0].length <= 1) return
    const newData = data.map(row => row.filter((_, i) => i !== activeCell.c))
    setData(newData)
    setActiveCell(null)
  }

  return (
    <div className="my-8 relative group/tableblock" tabIndex={0} onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setActiveCell(null)
      }
    }}>
      {/* Table Toolbar */}
      <div className={`transition-all duration-200 flex flex-wrap items-center gap-1 bg-white border border-gray-200 shadow-sm rounded-lg p-1.5 mb-2 max-w-fit ${activeCell ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
        {/* Insert / Layout */}
        <div className="flex items-center space-x-1">
          <button onClick={() => insertRow('above')} title="Insert Row Above" className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#0052CC] rounded"><ArrowUpToLine size={16}/></button>
          <button onClick={() => insertRow('below')} title="Insert Row Below" className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#0052CC] rounded"><ArrowDownToLine size={16}/></button>
          <button onClick={() => insertCol('left')} title="Insert Column Left" className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#0052CC] rounded"><ArrowLeftToLine size={16}/></button>
          <button onClick={() => insertCol('right')} title="Insert Column Right" className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#0052CC] rounded"><ArrowRightToLine size={16}/></button>
        </div>
        
        <div className="w-px h-5 bg-gray-200 mx-1"></div>
        
        {/* Alignment */}
        <div className="flex items-center space-x-1">
          <button onClick={() => updateStyle('align', 'left')} title="Align Left" className={`p-1.5 rounded ${activeCell && data[activeCell.r][activeCell.c].align === 'left' ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><AlignLeft size={16}/></button>
          <button onClick={() => updateStyle('align', 'center')} title="Align Center" className={`p-1.5 rounded ${activeCell && data[activeCell.r][activeCell.c].align === 'center' ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><AlignCenter size={16}/></button>
          <button onClick={() => updateStyle('align', 'right')} title="Align Right" className={`p-1.5 rounded ${activeCell && data[activeCell.r][activeCell.c].align === 'right' ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><AlignRight size={16}/></button>
        </div>

        <div className="w-px h-5 bg-gray-200 mx-1"></div>

        {/* Font Style & Size */}
        <div className="flex items-center space-x-1">
          <button onClick={() => toggleStyle('isBold')} title="Bold" className={`p-1.5 rounded ${activeCell && data[activeCell.r][activeCell.c].isBold ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><Bold size={16}/></button>
          <button onClick={() => toggleStyle('isItalic')} title="Italic" className={`p-1.5 rounded ${activeCell && data[activeCell.r][activeCell.c].isItalic ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><Italic size={16}/></button>
          <button onClick={() => adjustFontSize(-2)} title="Decrease Font Size" className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#0052CC] rounded font-bold text-sm leading-none flex items-center justify-center">A-</button>
          <span className="text-xs text-gray-500 w-4 text-center font-medium">{activeCell ? data[activeCell.r][activeCell.c].fontSize : 16}</span>
          <button onClick={() => adjustFontSize(2)} title="Increase Font Size" className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#0052CC] rounded font-bold text-sm leading-none flex items-center justify-center">A+</button>
        </div>

        <div className="w-px h-5 bg-gray-200 mx-1"></div>
        
        {/* Colors (Text & Background) */}
        <div className="flex items-center space-x-2 px-1">
          <div className="flex items-center group relative cursor-pointer">
            <Type size={16} className="text-gray-400 mr-1"/>
            <div className="flex space-x-1">
              {['#172B4D', '#0052CC', '#00875A', '#DE350B'].map(color => (
                <button key={color} onClick={() => updateStyle('textColor', color)} className={`w-4 h-4 rounded-full border border-transparent hover:scale-110 transition-transform`} style={{ backgroundColor: color }}></button>
              ))}
            </div>
          </div>
          <div className="flex items-center group relative cursor-pointer ml-2">
            <Palette size={16} className="text-gray-400 mr-1"/>
            <div className="flex space-x-1">
              {['transparent', '#E6F0FF', '#E3FCEF', '#FFF0B3', '#FFEBE6'].map(color => (
                <button key={color} onClick={() => updateStyle('bgColor', color)} className={`w-4 h-4 rounded border ${color === 'transparent' ? 'bg-white border-dashed border-gray-300' : 'border-transparent'} hover:scale-110 transition-transform`} style={{ backgroundColor: color !== 'transparent' ? color : undefined }}></button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="w-px h-5 bg-gray-200 mx-1"></div>
        
        {/* Deletion */}
        <div className="flex items-center space-x-1">
          <button onClick={removeRow} title="Delete Row" className="p-1.5 text-red-400 hover:bg-red-50 hover:text-red-600 rounded"><Trash2 size={16}/></button>
        </div>
      </div>

      {/* Global Table Controls (Show on hover table) */}
      {onDelete && (
        <div className="absolute -right-8 top-12 flex flex-col space-y-1 opacity-0 group-hover/tableblock:opacity-100 transition-opacity">
          {onDuplicate && <button onClick={onDuplicate} title="Duplicate Table" className="p-1.5 bg-white border border-gray-200 text-gray-500 hover:text-[#0052CC] shadow-sm rounded"><Copy size={16}/></button>}
          <button onClick={onDelete} title="Delete Table" className="p-1.5 bg-white border border-gray-200 text-gray-500 hover:text-red-500 shadow-sm rounded"><Trash2 size={16}/></button>
        </div>
      )}

      {/* The Resizable Table Container */}
      <div className="overflow-auto resize-x max-w-full pb-4 pr-4 border-b border-r border-transparent hover:border-gray-300 transition-colors">
        <table className="w-full border-collapse table-fixed min-w-[400px]">
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, colIndex) => (
                  <td 
                    key={colIndex} 
                    className={`border border-[#DFE1E6] min-w-[100px] transition-colors p-0 relative ${activeCell?.r === rowIndex && activeCell?.c === colIndex ? 'ring-2 ring-inset ring-[#0052CC] z-10' : 'z-0'}`}
                    style={{ backgroundColor: cell.bgColor !== 'transparent' ? cell.bgColor : undefined }}
                    onClick={() => setActiveCell({ r: rowIndex, c: colIndex })}
                  >
                    <div className={`w-full h-full p-0 flex ${cell.align === 'center' ? 'justify-center text-center' : cell.align === 'right' ? 'justify-end text-right' : 'justify-start text-left'}`}>
                      <input
                        type="text"
                        value={cell.text}
                        onFocus={() => setActiveCell({ r: rowIndex, c: colIndex })}
                        onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                        style={{ 
                          color: cell.textColor, 
                          fontSize: `${cell.fontSize}px`,
                          fontWeight: cell.isBold || rowIndex === 0 ? 'bold' : 'normal',
                          fontStyle: cell.isItalic ? 'italic' : 'normal'
                        }}
                        className={`w-full p-3 bg-transparent outline-none ${cell.align === 'center' ? 'text-center' : cell.align === 'right' ? 'text-right' : 'text-left'}`}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
