import React from 'react'
import { Bold, Italic, Underline as UnderlineIcon, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, Link as LinkIcon, Palette, Highlighter, Image as ImageIcon, Table } from 'lucide-react'

const FONTS = ['Inter', 'Arial', 'Courier New', 'Georgia', 'Times New Roman', 'Trebuchet MS', 'Verdana']
const SIZES = ['12px', '14px', '16px', '18px', '20px', '24px', '30px', '36px']

export default function GlobalToolbar({ editor, onAddContent }) {
  const toggleBold = () => editor?.chain().focus().toggleBold().run()
  const toggleItalic = () => editor?.chain().focus().toggleItalic().run()
  const toggleUnderline = () => editor?.chain().focus().toggleUnderline().run()
  const toggleBulletList = () => editor?.chain().focus().toggleBulletList().run()
  const toggleOrderedList = () => editor?.chain().focus().toggleOrderedList().run()
  const setAlign = (align) => editor?.chain().focus().setTextAlign(align).run()
  
  const setLink = () => {
    if (!editor) return
    const previousUrl = editor.getAttributes('link').href
    const url = window.prompt('URL', previousUrl)
    if (url === null) return
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }

  return (
    <div className="sticky top-4 z-20 w-full flex justify-center pointer-events-none mb-4">
      <div className="pointer-events-auto flex items-center bg-gray-50 rounded-lg p-1.5 border border-gray-200 shadow-md min-w-max">
        
        {/* Font Style & Size */}
        <select 
          disabled={!editor}
          onChange={(e) => editor?.chain().focus().setFontFamily(e.target.value).run()}
          value={editor?.getAttributes('textStyle').fontFamily || ''}
          className="ml-1 p-1.5 border border-transparent hover:border-gray-300 rounded text-sm text-gray-700 bg-transparent disabled:opacity-50 cursor-pointer outline-none focus:ring-2 focus:ring-[#0052CC]/20"
        >
          <option value="">Font</option>
          {FONTS.map(font => <option key={font} value={font}>{font}</option>)}
        </select>

        <select 
          disabled={!editor}
          onChange={(e) => editor?.chain().focus().setFontSize(e.target.value).run()}
          value={editor?.getAttributes('textStyle').fontSize || ''}
          className="ml-1 p-1.5 border border-transparent hover:border-gray-300 rounded text-sm text-gray-700 bg-transparent disabled:opacity-50 cursor-pointer outline-none focus:ring-2 focus:ring-[#0052CC]/20"
        >
          <option value="">Size</option>
          {SIZES.map(size => <option key={size} value={size}>{size}</option>)}
        </select>

        <div className="w-px h-6 bg-gray-300 mx-2"></div>

        {/* Formatting Tools */}
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={toggleBold} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive('bold') ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Bold"><Bold size={18} /></button>
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={toggleItalic} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive('italic') ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Italic"><Italic size={18} /></button>
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={toggleUnderline} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive('underline') ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Underline"><UnderlineIcon size={18} /></button>
        
        <div className="w-px h-6 bg-gray-300 mx-2"></div>
        
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={toggleBulletList} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive('bulletList') ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Bullet List"><List size={18} /></button>
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={toggleOrderedList} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive('orderedList') ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Numbered List"><ListOrdered size={18} /></button>
        
        <div className="w-px h-6 bg-gray-300 mx-2"></div>
        
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={() => setAlign('left')} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive({ textAlign: 'left' }) ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Align Left"><AlignLeft size={18} /></button>
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={() => setAlign('center')} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive({ textAlign: 'center' }) ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Align Center"><AlignCenter size={18} /></button>
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={() => setAlign('right')} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive({ textAlign: 'right' }) ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Align Right"><AlignRight size={18} /></button>
        
        <div className="w-px h-6 bg-gray-300 mx-2"></div>
        
        <button disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={setLink} className={`p-2 rounded hover:bg-white hover:shadow-sm transition-all ${editor?.isActive('link') ? 'bg-white shadow-sm text-[#0052CC]' : 'text-gray-600'} disabled:opacity-50`} title="Link"><LinkIcon size={18} /></button>
        
        {/* Colors */}
        <div className="flex items-center space-x-1 px-1">
          <div className="relative group/color flex items-center" title="Text Color">
            <Palette size={18} className="absolute pointer-events-none text-gray-600 group-hover/color:text-[#0052CC] left-2" />
            <input 
              type="color" 
              disabled={!editor}
              onMouseDown={(e) => e.preventDefault()}
              onChange={(e) => editor?.chain().focus().setColor(e.target.value).run()}
              className="w-8 h-8 opacity-0 cursor-pointer disabled:cursor-default"
            />
          </div>
          
          <div className="relative group/highlight flex items-center" title="Highlight Color">
            <Highlighter size={18} className="absolute pointer-events-none text-gray-600 group-hover/highlight:text-[#ffc400] left-2" />
            <input 
              type="color" 
              disabled={!editor}
              onMouseDown={(e) => e.preventDefault()}
              onChange={(e) => editor?.chain().focus().toggleHighlight({ color: e.target.value }).run()}
              className="w-8 h-8 opacity-0 cursor-pointer disabled:cursor-default"
            />
          </div>
        </div>

        <div className="w-px h-6 bg-gray-300 mx-2"></div>
        
        {/* Insert Tools */}
        <button onClick={() => onAddContent('diagram')} className="p-2 rounded hover:bg-white hover:shadow-sm transition-all text-gray-700 flex items-center space-x-1 ml-1" title="Insert Diagram">
          <img src="https://cc-fe-bifrost.prod-east.frontend.public.atl-paas.net/assets/master/whiteboard-icon.f6879358.svg" alt="Diagram" className="w-4 h-4" />
          <span className="text-sm font-medium pr-1">Diagram</span>
        </button>
        <button onClick={() => onAddContent('media')} className="p-2 rounded hover:bg-white hover:shadow-sm transition-all text-gray-700 flex items-center space-x-1" title="Insert Media">
          <ImageIcon size={18} className="text-[#00875A]" />
          <span className="text-sm font-medium pr-1">Media</span>
        </button>
        <button onClick={() => onAddContent('table')} className="p-2 rounded hover:bg-white hover:shadow-sm transition-all text-gray-700 flex items-center space-x-1" title="Insert Table">
          <Table size={18} className="text-[#42526E]" />
          <span className="text-sm font-medium pr-1">Table</span>
        </button>
      </div>
    </div>
  )
}
