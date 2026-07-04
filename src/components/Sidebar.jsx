import React, { useMemo, useState } from 'react'
import { FileText, Folder, Plus, Search, Settings, Trash2, UserPlus } from 'lucide-react'
import { filterPagesByQuery } from '../utils/searchPages'

export default function Sidebar({
  pages,
  workspaces,
  activePageId,
  activeWorkspaceId,
  onPageSelect,
  onDeletePage,
  onWorkspaceSelect,
  onCreateWorkspace,
  onCreatePageInWorkspace,
  onInviteToWorkspace,
}) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPages = useMemo(() => filterPagesByQuery(pages, workspaces, searchQuery), [pages, workspaces, searchQuery])

  return (
    <div className="w-64 border-r border-gray-200 h-full bg-gray-50 flex flex-col shrink-0 z-20">
      <div className="p-3">
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search pages..."
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-200 rounded text-sm focus:outline-none focus:border-[#0052CC] transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2 mt-4 flex items-center justify-between">
          <span>Workspaces</span>
          <button onClick={onCreateWorkspace} className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-800 transition-colors" title="New Workspace">
            <Plus size={14} />
          </button>
        </div>

        <div className="space-y-2">
          {workspaces.map((workspace) => {
            const workspacePages = filteredPages.filter((page) => page.workspace_id === workspace.id)
            return (
              <div key={workspace.id} className="rounded-md border border-gray-200 bg-white">
                <div className={`flex items-center justify-between px-2 py-2 rounded-t-md transition-colors ${activeWorkspaceId === workspace.id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                  <button
                    onClick={() => onWorkspaceSelect(workspace.id)}
                    className="flex items-center space-x-2 text-left flex-1 min-w-0"
                  >
                    <Folder size={16} className={activeWorkspaceId === workspace.id ? 'text-[#0052CC] shrink-0' : 'text-gray-500 shrink-0'} />
                    <span className={`truncate text-sm font-medium ${activeWorkspaceId === workspace.id ? 'text-[#0052CC]' : 'text-gray-700'}`}>
                      {workspace.name || 'Untitled Workspace'}
                    </span>
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); onCreatePageInWorkspace(workspace.id); }}
                    className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-800 transition-colors"
                    title="New Page"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); onInviteToWorkspace(workspace.id); }}
                    className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-800 transition-colors"
                    title="Invite Member"
                  >
                    <UserPlus size={14} />
                  </button>
                </div>

                <div className="px-1 pb-2">
                  {workspacePages.map((page) => (
                    <div key={page.id} className={`w-full group flex items-center justify-between px-2 py-1.5 rounded text-sm transition-colors ${activePageId === page.id ? 'bg-blue-100 text-[#0052CC] font-medium' : 'text-gray-700 hover:bg-gray-200'}`}>
                      <button
                        onClick={() => onPageSelect(page)}
                        className="flex items-center space-x-2 text-left flex-1 min-w-0"
                      >
                        <FileText size={15} className={activePageId === page.id ? 'text-[#0052CC] shrink-0' : 'text-gray-400 shrink-0'} />
                        <span className="truncate">{page.title || 'Untitled Page'}</span>
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); onDeletePage && onDeletePage(page.id); }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 hover:text-red-600 rounded text-gray-400 transition-all shrink-0 ml-2"
                        title="Delete Page"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                  {workspacePages.length === 0 && (
                    <div className="px-2 py-2 text-xs text-gray-500">
                      {searchQuery.trim() ? 'No matching pages.' : 'No pages yet.'}
                    </div>
                  )}
                </div>
              </div>
            )
          })}

          {workspaces.length === 0 && (
            <div className="px-2 py-3 text-sm text-gray-500 italic">No workspaces yet.</div>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200">
        <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
          <Settings size={16} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  )
}
