import React, { useState } from 'react'
import { X, Search, Network, GitBranch, Users, LayoutGrid, KanbanSquare } from 'lucide-react'

const TEMPLATE_CATEGORIES = [
  'All', 'Mind Map', 'Flowchart', 'Org Chart', 'SWOT', 'Kanban'
]

const TEMPLATES = [
  { id: 1, category: 'Mind Map', name: 'Basic Mind Map', color: 'bg-purple-100 border-purple-200', icon: Network },
  { id: 2, category: 'Mind Map', name: 'Project Planning', color: 'bg-purple-50 border-purple-200', icon: Network },
  { id: 3, category: 'Flowchart', name: 'Process Flowchart', color: 'bg-blue-100 border-blue-200', icon: GitBranch },
  { id: 4, category: 'Flowchart', name: 'Decision Tree', color: 'bg-blue-50 border-blue-200', icon: GitBranch },
  { id: 5, category: 'Org Chart', name: 'Corporate Hierarchy', color: 'bg-green-100 border-green-200', icon: Users },
  { id: 6, category: 'Org Chart', name: 'Team Structure', color: 'bg-green-50 border-green-200', icon: Users },
  { id: 7, category: 'SWOT', name: 'Standard SWOT', color: 'bg-orange-100 border-orange-200', icon: LayoutGrid },
  { id: 8, category: 'SWOT', name: 'Marketing SWOT', color: 'bg-orange-50 border-orange-200', icon: LayoutGrid },
  { id: 9, category: 'Kanban', name: 'Agile Sprint Board', color: 'bg-teal-100 border-teal-200', icon: KanbanSquare },
  { id: 10, category: 'Kanban', name: 'Task Management', color: 'bg-teal-50 border-teal-200', icon: KanbanSquare },
]

export default function TemplateGalleryModal({ onClose, onSelect }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' 
    ? TEMPLATES 
    : TEMPLATES.filter(t => t.category === activeCategory)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-8">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[80vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-[#172B4D]">Template Gallery</h2>
            <p className="text-sm text-gray-500 mt-1">Start your diagram with a pre-built layout</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 border-r border-gray-100 p-4 flex flex-col space-y-2 bg-gray-50/50">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search templates..." 
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-2 mt-2">Categories</div>
            {TEMPLATE_CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-primary text-white' : 'text-[#42526E] hover:bg-gray-100'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="flex-1 p-6 overflow-y-auto bg-gray-50/30">
            <div className="grid grid-cols-3 gap-6">
              {filtered.map(template => {
                const Icon = template.icon;
                return (
                <div 
                  key={template.id}
                  onClick={() => onSelect(template)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className={`h-40 rounded-xl border-2 ${template.color} mb-3 flex items-center justify-center group-hover:border-primary group-hover:shadow-lg transition-all relative overflow-hidden`}>
                    {/* Dynamic Template Icon */}
                    <div className="opacity-50 group-hover:opacity-100 transition-opacity">
                      <Icon size={60} strokeWidth={1.5} className="text-gray-600 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-[#172B4D] group-hover:text-primary transition-colors">{template.name}</h3>
                  <p className="text-xs text-gray-500">{template.category}</p>
                </div>
              )})}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 