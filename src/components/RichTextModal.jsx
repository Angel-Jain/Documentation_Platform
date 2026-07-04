import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TextStyle from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Link from '@tiptap/extension-link'
import { 
  Bold, Italic, Underline as UnderlineIcon, List, ListOrdered, 
  AlignLeft, AlignCenter, AlignRight, Link as LinkIcon, 
  Highlighter, X, Save, Type, Undo, Redo, Strikethrough, Code
} from 'lucide-react'

export default function RichTextModal({ initialContent, onSave, onClose }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Link.configure({ openOnClick: false }),
    ],
    content: initialContent || '',
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none min-h-screen p-12 max-w-[1000px] mx-auto bg-white shadow-sm border-x border-gray-100',
      },
    },
  })

  if (!editor) {
    return null
  }

  const handleAction = (e, action) => {
    e.preventDefault()
    action()
  }

  const setLink = () => {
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
    <div className="fixed inset-0 z-[99999] flex flex-col bg-gray-100 animate-in fade-in duration-200">
      
      {/* MS Word Style Header/Toolbar */}
      <div className="bg-white border-b border-gray-300 shadow-sm flex flex-col">
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#0052CC] text-white">
          <div className="flex items-center gap-2">
            <Type size={18} />
            <span className="font-semibold text-sm">Rich Text Editor (Full Screen)</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onClose} 
              className="px-3 py-1 text-sm font-medium hover:bg-white/20 rounded transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={() => onSave(editor.getHTML())}
              className="px-4 py-1 text-sm font-bold bg-white text-[#0052CC] hover:bg-gray-100 rounded shadow-sm flex items-center gap-2 transition-colors"
            >
              <Save size={16} />
              Save & Exit
            </button>
          </div>
        </div>

        {/* Formatting Toolbar */}
        <div className="px-4 py-2 flex flex-wrap items-center gap-1 bg-[#F3F2F1]">
          
          {/* Undo/Redo */}
          <div className="flex items-center space-x-1 pr-3 border-r border-gray-300">
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().undo().run())} className="p-1.5 rounded hover:bg-gray-200 text-gray-700" title="Undo"><Undo size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().redo().run())} className="p-1.5 rounded hover:bg-gray-200 text-gray-700" title="Redo"><Redo size={16} /></button>
          </div>

          {/* Headings */}
          <div className="flex items-center space-x-1 px-3 border-r border-gray-300">
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleHeading({ level: 1 }).run())} className={`px-2 py-1 text-sm font-bold rounded ${editor.isActive('heading', { level: 1 }) ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`}>H1</button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleHeading({ level: 2 }).run())} className={`px-2 py-1 text-sm font-bold rounded ${editor.isActive('heading', { level: 2 }) ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`}>H2</button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleHeading({ level: 3 }).run())} className={`px-2 py-1 text-sm font-bold rounded ${editor.isActive('heading', { level: 3 }) ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`}>H3</button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().setParagraph().run())} className={`px-2 py-1 text-sm rounded ${editor.isActive('paragraph') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`}>Normal</button>
          </div>

          {/* Font Styles */}
          <div className="flex items-center space-x-1 px-3 border-r border-gray-300">
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleBold().run())} className={`p-1.5 rounded ${editor.isActive('bold') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Bold"><Bold size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleItalic().run())} className={`p-1.5 rounded ${editor.isActive('italic') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Italic"><Italic size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleUnderline().run())} className={`p-1.5 rounded ${editor.isActive('underline') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Underline"><UnderlineIcon size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleStrike().run())} className={`p-1.5 rounded ${editor.isActive('strike') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Strikethrough"><Strikethrough size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleCode().run())} className={`p-1.5 rounded ${editor.isActive('code') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Inline Code"><Code size={16} /></button>
          </div>

          {/* Colors (Preset Buttons) */}
          <div className="flex items-center space-x-1 px-3 border-r border-gray-300">
            <div className="flex items-center bg-gray-100 rounded p-1">
              <span className="text-[10px] font-bold text-gray-500 mr-1 uppercase">A</span>
              <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().setColor('#172B4D').run())} className="w-4 h-4 rounded-full bg-[#172B4D] mx-0.5 border border-gray-300 hover:scale-110 transition-transform" title="Dark Text"></button>
              <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().setColor('#0052CC').run())} className="w-4 h-4 rounded-full bg-[#0052CC] mx-0.5 border border-gray-300 hover:scale-110 transition-transform" title="Blue Text"></button>
              <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().setColor('#FF5630').run())} className="w-4 h-4 rounded-full bg-[#FF5630] mx-0.5 border border-gray-300 hover:scale-110 transition-transform" title="Red Text"></button>
            </div>
            <div className="flex items-center bg-gray-100 rounded p-1 ml-1">
              <span className="text-[10px] font-bold text-gray-500 mr-1 uppercase"><Highlighter size={10} /></span>
              <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleHighlight({ color: '#ffc400' }).run())} className="w-4 h-4 rounded bg-[#ffc400] mx-0.5 border border-gray-300 hover:scale-110 transition-transform" title="Yellow Highlight"></button>
              <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleHighlight({ color: '#36B37E' }).run())} className="w-4 h-4 rounded bg-[#36B37E] mx-0.5 border border-gray-300 hover:scale-110 transition-transform" title="Green Highlight"></button>
              <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleHighlight().run())} className="w-4 h-4 rounded bg-white mx-0.5 border border-gray-300 hover:scale-110 transition-transform flex items-center justify-center" title="No Highlight"><X size={10} className="text-red-500" /></button>
            </div>
          </div>

          {/* Lists */}
          <div className="flex items-center space-x-1 px-3 border-r border-gray-300">
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleBulletList().run())} className={`p-1.5 rounded ${editor.isActive('bulletList') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Bullet List"><List size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().toggleOrderedList().run())} className={`p-1.5 rounded ${editor.isActive('orderedList') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Numbered List"><ListOrdered size={16} /></button>
          </div>

          {/* Alignment */}
          <div className="flex items-center space-x-1 px-3 border-r border-gray-300">
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().setTextAlign('left').run())} className={`p-1.5 rounded ${editor.isActive({ textAlign: 'left' }) ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Align Left"><AlignLeft size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().setTextAlign('center').run())} className={`p-1.5 rounded ${editor.isActive({ textAlign: 'center' }) ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Align Center"><AlignCenter size={16} /></button>
            <button onMouseDown={(e) => handleAction(e, () => editor.chain().focus().setTextAlign('right').run())} className={`p-1.5 rounded ${editor.isActive({ textAlign: 'right' }) ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Align Right"><AlignRight size={16} /></button>
          </div>

          {/* Extras */}
          <div className="flex items-center space-x-1 px-3">
            <button onMouseDown={(e) => handleAction(e, setLink)} className={`p-1.5 rounded ${editor.isActive('link') ? 'bg-gray-300' : 'hover:bg-gray-200'} text-gray-800`} title="Add Link"><LinkIcon size={16} /></button>
          </div>

        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-y-auto bg-gray-100 p-8">
        <EditorContent editor={editor} className="h-full" />
      </div>

    </div>
  )
}
