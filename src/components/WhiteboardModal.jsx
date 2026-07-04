import React, { useState } from 'react'
import { Tldraw, createShapeId, exportToBlob } from 'tldraw'
import 'tldraw/tldraw.css'
import { X, Check } from 'lucide-react'

// Helper to generate some template shapes
const createTemplateShapes = (editor, templateCategory) => {
  if (templateCategory === 'Mind Map') {
    const centerId = createShapeId()
    const leftId = createShapeId()
    const rightId = createShapeId()
    const topId = createShapeId()

    editor.createShapes([
      { id: centerId, type: 'geo', x: 400, y: 300, props: { w: 180, h: 80, text: 'Brainstorming', fill: 'solid', color: 'violet', size: 'l' } },
      { id: leftId, type: 'geo', x: 100, y: 300, props: { w: 140, h: 60, text: 'Idea 1', geo: 'ellipse', fill: 'semi', color: 'light-blue' } },
      { id: rightId, type: 'geo', x: 750, y: 300, props: { w: 140, h: 60, text: 'Idea 2', geo: 'ellipse', fill: 'semi', color: 'light-green' } },
      { id: topId, type: 'geo', x: 420, y: 100, props: { w: 140, h: 60, text: 'Idea 3', geo: 'ellipse', fill: 'semi', color: 'yellow' } },
      { id: createShapeId(), type: 'geo', x: 420, y: 500, props: { w: 140, h: 60, text: 'Idea 4', geo: 'ellipse', fill: 'semi', color: 'light-red' } },
      { id: createShapeId(), type: 'arrow', x: 490, y: 340, props: { start: { x: 0, y: 0 }, end: { x: -320, y: -10 } } },
      { id: createShapeId(), type: 'arrow', x: 490, y: 340, props: { start: { x: 0, y: 0 }, end: { x: 260, y: -10 } } },
      { id: createShapeId(), type: 'arrow', x: 490, y: 340, props: { start: { x: 0, y: 0 }, end: { x: 0, y: -180 } } },
      { id: createShapeId(), type: 'arrow', x: 490, y: 340, props: { start: { x: 0, y: 0 }, end: { x: 0, y: 160 } } },
    ])
  } else if (templateCategory === 'Flowchart') {
    const startId = createShapeId()
    const processId = createShapeId()
    const decisionId = createShapeId()
    const endId = createShapeId()

    editor.createShapes([
      { id: startId, type: 'geo', x: 300, y: 100, props: { w: 140, h: 60, text: 'Start', geo: 'ellipse', fill: 'solid', color: 'light-blue' } },
      { id: processId, type: 'geo', x: 300, y: 250, props: { w: 140, h: 80, text: 'Process Step', geo: 'rectangle', fill: 'semi', color: 'yellow' } },
      { id: decisionId, type: 'geo', x: 300, y: 400, props: { w: 140, h: 120, text: 'Decision?', geo: 'rhombus', fill: 'solid', color: 'light-green' } },
      { id: endId, type: 'geo', x: 300, y: 600, props: { w: 140, h: 60, text: 'End', geo: 'ellipse', fill: 'solid', color: 'light-red' } },
      { id: createShapeId(), type: 'arrow', x: 370, y: 160, props: { start: { x: 0, y: 0 }, end: { x: 0, y: 90 } } },
      { id: createShapeId(), type: 'arrow', x: 370, y: 330, props: { start: { x: 0, y: 0 }, end: { x: 0, y: 70 } } },
      { id: createShapeId(), type: 'arrow', x: 370, y: 520, props: { text: 'Yes', start: { x: 0, y: 0 }, end: { x: 0, y: 80 } } },
      { id: createShapeId(), type: 'geo', x: 550, y: 430, props: { w: 140, h: 60, text: 'Alternative', geo: 'rectangle', fill: 'semi', color: 'orange' } },
      { id: createShapeId(), type: 'arrow', x: 440, y: 460, props: { text: 'No', start: { x: 0, y: 0 }, end: { x: 110, y: 0 } } },
    ])
  } else if (templateCategory === 'SWOT') {
    editor.createShapes([
      { id: createShapeId(), type: 'geo', x: 200, y: 200, props: { w: 250, h: 200, text: 'STRENGTHS\n\n- Point 1\n- Point 2', align: 'start', fill: 'solid', color: 'light-green' } },
      { id: createShapeId(), type: 'geo', x: 470, y: 200, props: { w: 250, h: 200, text: 'WEAKNESSES\n\n- Point 1\n- Point 2', align: 'start', fill: 'solid', color: 'light-red' } },
      { id: createShapeId(), type: 'geo', x: 200, y: 420, props: { w: 250, h: 200, text: 'OPPORTUNITIES\n\n- Point 1\n- Point 2', align: 'start', fill: 'solid', color: 'light-blue' } },
      { id: createShapeId(), type: 'geo', x: 470, y: 420, props: { w: 250, h: 200, text: 'THREATS\n\n- Point 1\n- Point 2', align: 'start', fill: 'solid', color: 'orange' } },
    ])
  } else if (templateCategory === 'Org Chart') {
    const ceoId = createShapeId()
    const mgr1Id = createShapeId()
    const mgr2Id = createShapeId()
    
    editor.createShapes([
      { id: ceoId, type: 'geo', x: 400, y: 100, props: { w: 150, h: 60, text: 'CEO', fill: 'solid', color: 'blue' } },
      { id: mgr1Id, type: 'geo', x: 250, y: 250, props: { w: 150, h: 60, text: 'Manager A', fill: 'solid', color: 'light-blue' } },
      { id: mgr2Id, type: 'geo', x: 550, y: 250, props: { w: 150, h: 60, text: 'Manager B', fill: 'solid', color: 'light-blue' } },
      { id: createShapeId(), type: 'arrow', x: 475, y: 160, props: { start: { x: 0, y: 0 }, end: { x: -150, y: 90 } } },
      { id: createShapeId(), type: 'arrow', x: 475, y: 160, props: { start: { x: 0, y: 0 }, end: { x: 150, y: 90 } } },
    ])
  } else if (templateCategory === 'Kanban') {
    editor.createShapes([
      { id: createShapeId(), type: 'geo', x: 100, y: 100, props: { w: 250, h: 500, text: 'TODO', align: 'start', fill: 'solid', color: 'grey' } },
      { id: createShapeId(), type: 'geo', x: 400, y: 100, props: { w: 250, h: 500, text: 'IN PROGRESS', align: 'start', fill: 'solid', color: 'light-blue' } },
      { id: createShapeId(), type: 'geo', x: 700, y: 100, props: { w: 250, h: 500, text: 'DONE', align: 'start', fill: 'solid', color: 'light-green' } },
      { id: createShapeId(), type: 'geo', x: 120, y: 160, props: { w: 210, h: 80, text: 'Task 1', fill: 'solid', color: 'yellow' } },
      { id: createShapeId(), type: 'geo', x: 420, y: 160, props: { w: 210, h: 80, text: 'Task 2', fill: 'solid', color: 'yellow' } },
    ])
  }
}

export default function WhiteboardModal({ onClose, onSave, initialSnapshot, templateCategory }) {
  const [editor, setEditor] = useState(null)

  const handleMount = (ed) => {
    setEditor(ed)
    
    // Load existing diagram if editing
    if (initialSnapshot) {
      ed.store.loadSnapshot(initialSnapshot)
    } 
    // Create new template if selected
    else if (templateCategory) {
      createTemplateShapes(ed, templateCategory)
      ed.zoomToFit()
    }
  }

  const handleInsert = async () => {
    if (!editor) return

    const shapeIds = Array.from(editor.getCurrentPageShapeIds())
    
    if (shapeIds.length === 0) {
      onSave(null)
      onClose()
      return
    }

    try {
      // Export diagram to PNG blob
      const blob = await exportToBlob({
        editor,
        ids: shapeIds,
        format: 'png',
        opts: { padding: 32, background: true }
      })
      
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64data = reader.result
        const snapshot = editor.store.getSnapshot()
        
        onSave({ snapshot, imageUrl: base64data })
        onClose()
      }
      reader.readAsDataURL(blob)
    } catch (e) {
      console.error("Failed to export diagram", e)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <div className="flex items-center justify-between px-4 h-14 border-b border-border bg-white shadow-sm z-10">
        <div className="flex items-center space-x-4">
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-md text-gray-500 transition-colors">
            <X size={20} />
          </button>
          <div className="font-semibold text-foreground">
            {templateCategory ? `${templateCategory} Template` : 'Whiteboard'}
          </div>
        </div>
        <div>
          <button onClick={handleInsert} className="flex items-center space-x-2 bg-[#0052CC] hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors shadow-sm">
            <Check size={16} />
            <span>Insert into Page</span>
          </button>
        </div>
      </div>
      <div className="flex-1 relative">
        <Tldraw onMount={handleMount} />
      </div>
    </div>
  )
}
