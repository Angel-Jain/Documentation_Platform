import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TextStyle from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import FontFamily from '@tiptap/extension-font-family'
import { FontSize } from '../extensions/FontSize'
import { useEffect } from 'react'

export default function TextEditor({ content, onChange, onFocus, placeholder }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      FontFamily,
      FontSize,
      Color,
      Highlight.configure({ multicolor: true }),
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Link.configure({ openOnClick: false }),
      Placeholder.configure({
        placeholder: placeholder || '',
        emptyEditorClass: 'is-editor-empty',
      }),
    ],
    content: content || '',
    autofocus: 'end',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
      if (onFocus && editor.isFocused) onFocus(editor)
    },
    onFocus: ({ editor }) => {
      if (onFocus) onFocus(editor)
    },
    editorProps: {
      attributes: {
        class: 'prose max-w-none focus:outline-none min-h-[100px] py-2',
      },
    },
  })

  // To force re-render when editor state changes for active states
  useEffect(() => {
    if (editor) {
      const handleTransaction = () => {
        if (onFocus && editor.isFocused) {
          // Triggering an update to the parent so toolbar stays in sync
          onFocus(editor, Date.now())
        }
      }
      editor.on('transaction', handleTransaction)
      return () => {
        editor.off('transaction', handleTransaction)
      }
    }
  }, [editor, onFocus])

  // Call onFocus initially if this editor was just added and auto-focused
  useEffect(() => {
    if (editor && editor.isFocused && onFocus) {
      onFocus(editor, Date.now())
    }
  }, [editor, onFocus])

  if (!editor) {
    return null
  }

  return (
    <div className="relative group">
      <EditorContent editor={editor} />
    </div>
  )
}
