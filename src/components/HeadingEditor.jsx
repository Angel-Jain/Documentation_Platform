import { useEditor, EditorContent, BubbleMenu } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TextStyle from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import TextAlign from '@tiptap/extension-text-align'
import Document from '@tiptap/extension-document'
import Heading from '@tiptap/extension-heading'
import Text from '@tiptap/extension-text'
import Placeholder from '@tiptap/extension-placeholder'
import { AlignLeft, AlignCenter, AlignRight, Palette } from 'lucide-react'
import React, { useEffect } from 'react'

const CustomDocument = Document.extend({
  content: 'heading',
})

export default function HeadingEditor({ title = '', onChange }) {
  const editor = useEditor({
    extensions: [
      CustomDocument,
      Text,
      Heading.configure({ levels: [1] }),
      TextStyle,
      Color,
      TextAlign.configure({ types: ['heading'] }),
      Placeholder.configure({
        placeholder: 'Give this page a title...',
        emptyEditorClass: 'is-editor-empty before:content-[attr(data-placeholder)] before:text-gray-300 before:float-left before:pointer-events-none',
      }),
    ],
    content: `<h1>${title}</h1>`,
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getText())
      }
    },
    editorProps: {
      attributes: {
        class: 'text-5xl font-bold text-[#172B4D] mb-6 focus:outline-none placeholder-gray-300',
      },
    },
  })

  useEffect(() => {
    if (editor && title !== editor.getText()) {
      editor.commands.setContent(`<h1>${title}</h1>`)
    }
  }, [title, editor])

  if (!editor) return null

  const setAlign = (align) => editor.chain().focus().setTextAlign(align).run()

  return (
    <div className="relative group">
      {editor && (
        <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }} className="flex overflow-hidden items-center bg-white border border-gray-200 rounded-lg shadow-xl px-1 py-1 -mt-2">
          <button onClick={() => setAlign('left')} className={`p-2 rounded hover:bg-gray-100 ${editor.isActive({ textAlign: 'left' }) ? 'text-[#0052CC] bg-blue-50' : 'text-gray-600'}`}><AlignLeft size={16} /></button>
          <button onClick={() => setAlign('center')} className={`p-2 rounded hover:bg-gray-100 ${editor.isActive({ textAlign: 'center' }) ? 'text-[#0052CC] bg-blue-50' : 'text-gray-600'}`}><AlignCenter size={16} /></button>
          <button onClick={() => setAlign('right')} className={`p-2 rounded hover:bg-gray-100 ${editor.isActive({ textAlign: 'right' }) ? 'text-[#0052CC] bg-blue-50' : 'text-gray-600'}`}><AlignRight size={16} /></button>
          <div className="w-px h-5 bg-gray-200 mx-1"></div>
          <button onClick={() => editor.chain().focus().setColor('#0052CC').run()} className="p-2 rounded hover:bg-gray-100 text-[#0052CC]"><Palette size={16} /></button>
          <button onClick={() => editor.chain().focus().setColor('#FF5630').run()} className="p-2 rounded hover:bg-gray-100 text-[#FF5630]"><Palette size={16} /></button>
          <button onClick={() => editor.chain().focus().setColor('#36B37E').run()} className="p-2 rounded hover:bg-gray-100 text-[#36B37E]"><Palette size={16} /></button>
          <button onClick={() => editor.chain().focus().setColor('#172B4D').run()} className="p-2 rounded hover:bg-gray-100 text-[#172B4D]"><Palette size={16} /></button>
        </BubbleMenu>
      )}
      <EditorContent editor={editor} />
    </div>
  )
}
