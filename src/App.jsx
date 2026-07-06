import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import TextEditor from './components/TextEditor'
import AddContentButton from './components/AddContentButton'
import DiagramTypeModal from './components/DiagramTypeModal'
import TemplateGalleryModal from './components/TemplateGalleryModal'
import WhiteboardModal from './components/WhiteboardModal'
import MediaGallery from './components/MediaGallery'
import TableModule from './components/TableModule'
import TableSelectorModal from './components/TableSelectorModal'
import HeadingEditor from './components/HeadingEditor'
import GlobalToolbar from './components/GlobalToolbar'
import Sidebar from './components/Sidebar'
import { getPagePublishRequest } from './utils/pagePublish'
import { Share, MoreHorizontal, Link as LinkIcon, Edit2, Trash2 } from 'lucide-react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      useEffect(() => {
    if (urlPageName && savedPages.length > 0) {
      const targetPage = savedPages.find(p => {
        const slug = encodeURIComponent((p.title || 'Untitled Page').replace(/\s+/g, '-'))
        return slug === encodeURIComponent(urlPageName) || p.title === urlPageName
      })
      if (targetPage && targetPage.id !== activePageId) {
        selectPage(targetPage, false);
      }
    }
  }, [urlPageName, savedPages, activePageId]);

  useEffect(() => {
    if (diagramFlow.step) {
      let stepName = diagramFlow.step;
      if (stepName === 'type_selection') stepName = 'diagram';
      if (stepName === 'gallery') stepName = 'template-gallery';
      updateUrl(activePageId, activeWorkspaceId, stepName)
    } else if (uiComponent && ['whiteboard', 'template-gallery', 'diagram'].includes(uiComponent)) {
      updateUrl(activePageId, activeWorkspaceId, '')
    }
  }, [diagramFlow.step])

  useEffect(() => {
    if (showTableSelector) {
      updateUrl(activePageId, activeWorkspaceId, 'table')
    } else if (uiComponent === 'table') {
      updateUrl(activePageId, activeWorkspaceId, '')
    }
  }, [showTableSelector])

  useEffect(() => {
    if (uiComponent === 'whiteboard' || uiComponent === 'template-gallery' || uiComponent === 'diagram') {
      let stepVal = uiComponent;
      if (uiComponent === 'diagram') stepVal = 'type_selection';
      if (uiComponent === 'template-gallery') stepVal = 'gallery';
      if (diagramFlow.step !== stepVal) setDiagramFlow(prev => ({ ...prev, step: stepVal }))
    } else if (uiComponent === 'table') {
      if (!showTableSelector) setShowTableSelector(true)
    } else {
      if (diagramFlow.step) setDiagramFlow(prev => ({ ...prev, step: null }))
      if (showTableSelector) setShowTableSelector(false)
    }
  }, [uiComponent])

  return (
        <div className="p-8 bg-red-100 text-red-900 min-h-screen z-[999999] relative">
          <h1 className="text-3xl font-bold mb-4">CRASH DETECTED</h1>
          <pre className="whitespace-pre-wrap bg-white p-4 rounded shadow">{this.state.error && this.state.error.toString()}</pre>
          <pre className="whitespace-pre-wrap bg-white p-4 rounded shadow mt-4 text-sm">{this.state.error && this.state.error.stack}</pre>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-red-600 text-white rounded">Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [blocks, setBlocks] = useState([
    { id: '1', type: 'text', content: '' }
  ])

  const [diagramFlow, setDiagramFlow] = useState({ step: null, activeBlockId: null, templateCategory: null })
  const [showTableSelector, setShowTableSelector] = useState(false)
  const [showToolbar, setShowToolbar] = useState(false)
  const [activeEditor, setActiveEditor] = useState(null)
  const [activeBlockId, setActiveBlockId] = useState(null)
  const [editorTick, setEditorTick] = useState(0)
  const [tableInsertData, setTableInsertData] = useState(null)

  const [pageTitle, setPageTitle] = useState('')

  const [savedPages, setSavedPages] = useState([])
  const [activePageId, setActivePageId] = useState(null)
  const [workspaces, setWorkspaces] = useState([])
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  
  // Custom URL parser to avoid React Router remounts on deep links
  const pathParts = location.pathname.split('/').filter(Boolean)
  let urlWorkspaceName = null
  let urlPageName = null
  let uiComponent = null

  if (pathParts[0] === 'workspaces' && pathParts[1]) {
    urlWorkspaceName = decodeURIComponent(pathParts[1])
    if (pathParts[2] === 'pages' && pathParts[3]) {
      urlPageName = decodeURIComponent(pathParts[3])
      if (pathParts[4]) {
        uiComponent = pathParts[4]
      }
    }
  }

  const [session, setSession] = useState({ userId: null, workspaceId: null })
  const [isPublishing, setIsPublishing] = useState(false)

  const [lastEdited, setLastEdited] = useState(Date.now())
  const [lastEditedText, setLastEditedText] = useState('Edited just now')

  const updateUrl = (pageId, workspaceId, uiParam, customWsName, customPageTitle) => {
    let url = '/'
    if (workspaceId) {
      const ws = workspaces.find(w => w.id === workspaceId)
      const wName = customWsName !== undefined ? customWsName : (ws ? ws.name : 'Untitled Workspace')
      const wSlug = encodeURIComponent((wName || 'Untitled Workspace').replace(/\s+/g, '-'))
      url = `/workspaces/${wSlug}`
      
      if (pageId) {
        const p = savedPages.find(p => p.id === pageId)
        const pTitle = customPageTitle !== undefined ? customPageTitle : (p ? p.title : 'Untitled Page')
        const pSlug = encodeURIComponent((pTitle || 'Untitled Page').replace(/\s+/g, '-'))
        url += `/pages/${pSlug}`
      }
    }
    
    const ui = uiParam !== undefined ? uiParam : uiComponent
    if (ui && workspaceId && pageId) {
      url += `/${ui}`
    }
    
    navigate(url, { replace: true })
  }

  const selectPage = (page, replaceUrl = true) => {
    setActivePageId(page.id)
    setActiveWorkspaceId(page.workspace_id || activeWorkspaceId)
    setPageTitle(page.title || '')
    if (page.content && Array.isArray(page.content)) {
      setBlocks(page.content)
    } else {
      setBlocks([{ id: Date.now().toString(), type: 'text', content: '' }])
    }
    if (replaceUrl) {
      updateUrl(page.id, page.workspace_id || activeWorkspaceId)
    }
  }

  useEffect(() => {
    setLastEdited(Date.now())
    setLastEditedText('Edited just now')
  }, [blocks, pageTitle])

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = Math.floor((Date.now() - lastEdited) / 1000)
      if (diff < 60) setLastEditedText('Edited just now')
      else if (diff < 3600) setLastEditedText(`Edited ${Math.floor(diff / 60)}m ago`)
      else setLastEditedText(`Edited ${Math.floor(diff / 3600)}h ago`)
    }, 60000)
    return () => clearInterval(interval)
  }, [lastEdited])

  useEffect(() => {
    const initSession = async () => {
      try {
        let user
        const usersRes = await fetch('http://127.0.0.1:8000/users/')
        const usersData = await usersRes.json()
        if (usersData.length > 0) {
          user = usersData[0]
        } else {
          const userRes = await fetch('http://127.0.0.1:8000/users/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Angel Jain', email: 'angel@example.com' })
          })
          user = await userRes.json()
        }

        const wsGetRes = await fetch('http://127.0.0.1:8000/workspaces/')
        const workspaceData = await wsGetRes.json()
        let workspaceToUse = null

        if (workspaceData.length > 0) {
          setWorkspaces(workspaceData)
          workspaceToUse = workspaceData[0]
          setActiveWorkspaceId(workspaceData[0].id)
        } else {
          const wsRes = await fetch('http://127.0.0.1:8000/workspaces/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'My Workspace', owner_id: user.id })
          })
          workspaceToUse = await wsRes.json()
          setWorkspaces([workspaceToUse])
          setActiveWorkspaceId(workspaceToUse.id)
        }

        setSession({ userId: user.id, workspaceId: workspaceToUse.id })

        fetchPages(urlPageId, urlWorkspaceId || workspaceToUse.id)
      } catch (err) {
        console.error('Failed to initialize backend session:', err)
      }
    }

    initSession()
  }, [])

  const fetchPages = async (pageNameFromUrl, workspaceId, workspaceName) => {
    if (!workspaceId) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/workspaces/${workspaceId}/pages`)
      if (res.ok) {
        const data = await res.json()
        setSavedPages(data)

        if (pageNameFromUrl) {
          const targetPage = data.find((page) => {
             const slug = encodeURIComponent((page.title || 'Untitled Page').replace(/\s+/g, '-'));
             return slug === encodeURIComponent(pageNameFromUrl) || page.title === pageNameFromUrl;
          })
          if (targetPage) {
            selectPage(targetPage, false)
            updateUrl(targetPage.id, workspaceId, undefined, workspaceName, targetPage.title)
            return
          }
        }

        if (!activePageId && data.length > 0) {
          const defaultPage = data[0]
          selectPage(defaultPage, false)
          updateUrl(defaultPage.id, workspaceId, undefined, workspaceName, defaultPage.title)
        } else if (workspaceId && !activePageId) {
          updateUrl(null, workspaceId, undefined, workspaceName, null)
        }
      }
    } catch (err) {
      console.error('Failed to fetch pages:', err)
    }
  }

  const handlePageSelect = (page) => {
    selectPage(page)
  }

  const handleCreateWorkspace = async () => {
    if (!session.userId) {
      alert('Session not initialized. Ensure the Python backend is running at http://127.0.0.1:8000.')
      return
    }

    const name = window.prompt('Enter workspace name')
    if (!name || !name.trim()) return

    try {
      const res = await fetch('http://127.0.0.1:8000/workspaces/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), owner_id: session.userId })
      })

      if (res.ok) {
        const createdWorkspace = await res.json()
        setWorkspaces((prev) => [...prev, createdWorkspace])
        setActiveWorkspaceId(createdWorkspace.id)
        setSession((prev) => ({ ...prev, workspaceId: createdWorkspace.id }))
        updateUrl(activePageId, createdWorkspace.id)
      } else {
        alert('Failed to create workspace.')
      }
    } catch (err) {
      console.error('Error creating workspace:', err)
      alert('Error connecting to backend.')
    }
  }

  const handleInviteToWorkspace = async (workspaceId) => {
    if (!workspaceId) {
      alert('Select a workspace first.')
      return
    }

    const email = window.prompt('Enter user email')
    if (!email || !email.trim()) return

    const name = window.prompt('Enter user name') || email.trim().split('@')[0]

    try {
      const usersRes = await fetch('http://127.0.0.1:8000/users/')
      const users = await usersRes.json()
      let invitedUser = users.find((user) => user.email?.toLowerCase() === email.trim().toLowerCase())

      if (!invitedUser) {
        const createUserRes = await fetch('http://127.0.0.1:8000/users/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim() })
        })

        if (!createUserRes.ok) {
          alert('Failed to create invited user.')
          return
        }

        invitedUser = await createUserRes.json()
      }

      const memberRes = await fetch(`http://127.0.0.1:8000/workspaces/${workspaceId}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: invitedUser.id,
          role: 'EDITOR'
        })
      })

      if (memberRes.ok) {
        alert(`${invitedUser.name} added to workspace.`)
      } else {
        alert('Failed to add workspace member.')
      }
    } catch (err) {
      console.error('Error inviting workspace member:', err)
      alert('Error connecting to backend.')
    }
  }

  const handleNewPage = (workspaceId = activeWorkspaceId) => {
    if (!workspaceId) {
      alert('Create a workspace first to add pages.')
      return
    }

    const draftPage = {
      id: `draft-${Date.now()}`,
      title: '',
      workspace_id: workspaceId,
      content: [{ id: Date.now().toString(), type: 'text', content: '' }],
      isDraft: true,
    }

    setActiveWorkspaceId(workspaceId)
    setActivePageId(draftPage.id)
    setPageTitle('')
    setBlocks(draftPage.content)
    setSavedPages((prev) => [draftPage, ...prev.filter((page) => !(page.isDraft && page.workspace_id === workspaceId))])
    updateUrl(draftPage.id, workspaceId)
  }

  const handlePublish = async () => {
    const targetWorkspaceId = activeWorkspaceId || session.workspaceId || workspaces[0]?.id

    if (!session.userId || !targetWorkspaceId) {
      alert('Session not initialized. Ensure the Python backend is running at http://127.0.0.1:8000.')
      return
    }

    setIsPublishing(true)
    try {
      const { url, method } = getPagePublishRequest(activePageId, activeWorkspaceId)

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: pageTitle || 'Untitled Page',
          content: blocks,
          workspace_id: targetWorkspaceId,
          author_id: session.userId
        })
      })

      if (res.ok) {
        const savedPage = await res.json()
        if (!activePageId) setActivePageId(savedPage.id)
        alert('Page successfully saved!')
        fetchPages()
      } else {
        alert('Failed to publish page.')
      }
    } catch (err) {
      console.error(err)
      alert('Error connecting to backend.')
    } finally {
      setIsPublishing(false)
    }
  }

  const handleDeletePage = async (pageId) => {
    if (!window.confirm('Are you sure you want to delete this page?')) return

    if (pageId.startsWith('draft-')) {
      setSavedPages((prev) => prev.filter((page) => page.id !== pageId))
      if (activePageId === pageId) {
        handleNewPage(activeWorkspaceId)
      }
      return
    }

    try {
      const res = await fetch(`http://127.0.0.1:8000/workspaces/${activeWorkspaceId}/pages/${pageId}`, {
        method: 'DELETE'
      })
      if (res.ok) {
        if (activePageId === pageId) {
          handleNewPage()
        }
        fetchPages()
      } else {
        alert('Failed to delete page.')
      }
    } catch (err) {
      console.error('Error deleting page:', err)
      alert('Error connecting to backend.')
    }
  }

  const handleAddContent = (type) => {
    let targetIndex = blocks.length
    let newBlocksList = [...blocks]

    if (activeBlockId) {
      const idx = newBlocksList.findIndex(b => b.id === activeBlockId)
      if (idx >= 0) {
        targetIndex = idx + 1
        const activeBlock = newBlocksList[idx]
        const isEmptyText = activeBlock.type === 'text' && (!activeBlock.content || activeBlock.content === '<p></p>')
        if (isEmptyText) {
          newBlocksList.splice(idx, 1)
          targetIndex = idx
        }
      }
    } else {
      const lastBlock = newBlocksList[newBlocksList.length - 1]
      const isEmptyText = lastBlock && lastBlock.type === 'text' && (!lastBlock.content || lastBlock.content === '<p></p>')
      if (isEmptyText) {
        newBlocksList.pop()
        targetIndex = newBlocksList.length
      }
    }

    if (type === 'diagram') {
      const newBlockId = Date.now().toString()
      setDiagramFlow({ step: 'type_selection', activeBlockId: newBlockId, templateCategory: null, insertIndex: targetIndex, baseBlocks: newBlocksList })
      return
    }

    if (type === 'table') {
      setShowTableSelector(true)
      setTableInsertData({ targetIndex, baseBlocks: newBlocksList })
      return
    }

    const newBlock = { id: Date.now().toString(), type, content: '' }
    const textBlock = { id: Date.now().toString() + '_text', type: 'text', content: '' }
    newBlocksList.splice(targetIndex, 0, newBlock, textBlock)
    setBlocks(newBlocksList)
  }

  const handleUpdateBlock = (id, content) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content } : b))
  }

  const handleDeleteBlock = (id) => {
    setBlocks(blocks.filter(b => b.id !== id))
  }

  const handleDiagramTypeSelect = (choice) => {
    if (choice === 'scratch') {
      setDiagramFlow({ ...diagramFlow, step: 'whiteboard', templateCategory: null })
    } else if (choice === 'template') {
      setDiagramFlow({ ...diagramFlow, step: 'gallery' })
    }
  }

  const handleTemplateSelect = (template) => {
    setDiagramFlow({ ...diagramFlow, step: 'whiteboard', templateCategory: template.category })
  }

  const handleSaveDiagram = (diagramData) => {
    if (!diagramData) {
      setDiagramFlow({ step: null, activeBlockId: null, templateCategory: null })
      return
    }

    const existingIndex = blocks.findIndex(b => b.id === diagramFlow.activeBlockId)
    if (existingIndex >= 0) {
      handleUpdateBlock(diagramFlow.activeBlockId, diagramData)
    } else {
      let finalBlocks = diagramFlow.baseBlocks ? [...diagramFlow.baseBlocks] : [...blocks]
      let insertIndex = diagramFlow.insertIndex !== undefined ? diagramFlow.insertIndex : finalBlocks.length

      finalBlocks.splice(insertIndex, 0,
        { id: diagramFlow.activeBlockId, type: 'diagram', content: diagramData },
        { id: Date.now().toString() + '_text', type: 'text', content: '' }
      )
      setBlocks(finalBlocks)
    }
    setDiagramFlow({ step: null, activeBlockId: null, templateCategory: null })
  }

  const handleEditDiagram = (blockId) => {
    setDiagramFlow({ step: 'whiteboard', activeBlockId: blockId, templateCategory: null })
  }

  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen bg-background h-screen overflow-hidden">
        <header className="flex h-14 items-center px-4 border-b border-border justify-between shrink-0 bg-white z-20 shadow-sm">
          <div className="flex items-center space-x-4"></div>
          <div className="flex items-center space-x-3">
            <div className="text-xs text-gray-400 mr-4 hidden sm:block">{lastEditedText}</div>
            <button 
              onClick={handlePublish}
              disabled={isPublishing}
              className="bg-[#0052CC] hover:bg-blue-700 text-white px-4 py-1.5 rounded font-medium text-sm transition-colors disabled:opacity-70"
            >
              {isPublishing ? 'Publishing...' : 'Publish'}
            </button>
            <button onClick={handleNewPage} className="text-sm font-medium text-gray-600 hover:bg-gray-100 px-3 py-1.5 rounded transition-colors">
              Close
            </button>
            <button onClick={() => alert('Share dialog opened for: ' + (pageTitle || 'Untitled Page'))} className="text-sm font-medium text-gray-600 hover:bg-gray-100 px-3 py-1.5 rounded transition-colors">
              Share
            </button>
            <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Link copied to clipboard!'); }} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded transition-colors"><LinkIcon size={16} /></button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar 
            pages={savedPages}
            workspaces={workspaces}
            activePageId={activePageId}
            activeWorkspaceId={activeWorkspaceId}
            onPageSelect={handlePageSelect}
            onDeletePage={handleDeletePage}
            onWorkspaceSelect={(workspaceId) => {
              setActiveWorkspaceId(workspaceId)
              fetchPages(null, workspaceId)
            }}
            onCreateWorkspace={handleCreateWorkspace}
            onCreatePageInWorkspace={handleNewPage}
            onInviteToWorkspace={handleInviteToWorkspace}
          />

          <div className="flex-1 flex flex-col min-w-0 relative overflow-y-auto">
            {showToolbar && (
              <GlobalToolbar editor={activeEditor} onAddContent={handleAddContent} />
            )}

            <main 
              className="max-w-5xl pl-16 pr-8 pt-8 pb-40 min-h-screen cursor-text"
              onClick={(e) => {
                if (e.target.tagName.toLowerCase() === 'main') {
                  const lastBlock = blocks[blocks.length - 1]
                  if (!lastBlock || lastBlock.type !== 'text') {
                    setBlocks([...blocks, { id: Date.now().toString(), type: 'text', content: '' }])
                  }
                }
              }}
            >
              <HeadingEditor title={pageTitle} onChange={setPageTitle} />
              
              <div className="text-gray-500 mb-10 flex items-center space-x-3 text-sm pb-4">
                <div className="w-6 h-6 rounded-full bg-[#5E6C84] flex items-center justify-center text-white font-medium text-xs">AJ</div>
                <div className="flex items-center space-x-2">
                  <span>By <span className="font-medium text-[#172B4D]">Angel Jain</span></span>
                </div>
              </div>

              <div className="space-y-4">
                {blocks.map((block, index) => (
                  <div key={block.id} className="relative group">
                    {block.type === 'text' && (
                      <TextEditor 
                        content={block.content} 
                        onChange={(content) => handleUpdateBlock(block.id, content)} 
                        onFocus={(editor, tick) => {
                          setActiveEditor(editor)
                          setActiveBlockId(block.id)
                          if (tick) setEditorTick(tick)
                        }}
                        placeholder={index === 0 ? 'Start writing here...' : ''}
                      />
                    )}
                    {block.type === 'media' && (
                      <MediaGallery 
                        initialUrl={block.content} 
                        onUpload={(url) => handleUpdateBlock(block.id, url)} 
                        onDelete={() => setBlocks(blocks.filter(b => b.id !== block.id))}
                        onDuplicate={() => {
                          const newBlock = { ...block, id: Date.now().toString() }
                          const blockIndex = blocks.findIndex(b => b.id === block.id)
                          const newBlocks = [...blocks]
                          newBlocks.splice(blockIndex + 1, 0, newBlock)
                          setBlocks(newBlocks)
                        }}
                      />
                    )}
                    {block.type === 'table' && (
                      <TableModule 
                        initialRows={block.content?.rows || 3} 
                        initialCols={block.content?.cols || 3} 
                        onDelete={() => setBlocks(blocks.filter(b => b.id !== block.id))}
                        onDuplicate={() => {
                          const newBlock = { ...block, id: Date.now().toString() }
                          const blockIndex = blocks.findIndex(b => b.id === block.id)
                          const newBlocks = [...blocks]
                          newBlocks.splice(blockIndex + 1, 0, newBlock)
                          setBlocks(newBlocks)
                        }}
                      />
                    )}
                    {block.type === 'diagram' && block.content?.imageUrl && (
                      <div className="my-6 relative group inline-block w-full">
                        <div className="w-full bg-white border border-gray-200 rounded-xl flex items-center justify-center p-2 shadow-sm overflow-hidden resize min-h-[300px] min-w-[300px]">
                          <img src={block.content.imageUrl} alt="Diagram" className="w-full h-full object-contain pointer-events-none" />
                        </div>
                        
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-2 bg-white border border-gray-200 shadow-md rounded-lg p-1">
                          <button 
                            onClick={() => handleEditDiagram(block.id)}
                            className="flex items-center space-x-1 px-3 py-1.5 hover:bg-gray-100 rounded-md text-sm font-medium text-gray-700 transition-colors"
                          >
                            <Edit2 size={14} />
                            <span>Edit</span>
                          </button>
                          <div className="w-px h-4 bg-gray-200"></div>
                          <button 
                            onClick={() => handleDeleteBlock(block.id)}
                            className="flex items-center space-x-1 px-3 py-1.5 hover:bg-red-50 text-red-600 rounded-md text-sm font-medium transition-colors"
                          >
                            <Trash2 size={14} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </main>

            <div className="fixed bottom-0 left-0 right-0 py-6 bg-gradient-to-t from-white via-white to-transparent pointer-events-none flex justify-center z-40">
              <div className="w-full max-w-4xl px-8 mx-auto pointer-events-auto flex justify-start">
                <AddContentButton 
                  isOpen={showToolbar} 
                  onClick={() => {
                    setShowToolbar(!showToolbar)
                    if (!showToolbar) {
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }
                  }}
                />
              </div>
            </div>

            {diagramFlow.step === 'type_selection' && (
              <DiagramTypeModal 
                onClose={() => setDiagramFlow({ step: null, activeBlockId: null, templateCategory: null })} 
                onSelect={handleDiagramTypeSelect} 
              />
            )}

            {diagramFlow.step === 'gallery' && (
              <TemplateGalleryModal 
                onClose={() => setDiagramFlow({ step: null, activeBlockId: null, templateCategory: null })}
                onSelect={handleTemplateSelect}
              />
            )}

            {diagramFlow.step === 'whiteboard' && (
              <WhiteboardModal 
                onClose={() => setDiagramFlow({ step: null, activeBlockId: null, templateCategory: null })} 
                onSave={handleSaveDiagram}
                templateCategory={diagramFlow.templateCategory}
                initialSnapshot={
                  blocks.find(b => b.id === diagramFlow.activeBlockId)?.content?.snapshot
                }
              />
            )}

            {showTableSelector && (
              <TableSelectorModal
                onClose={() => setShowTableSelector(false)}
                onSelect={(rows, cols) => {
                  setShowTableSelector(false)
                  const base = tableInsertData?.baseBlocks ?? blocks
                  const targetIndex = tableInsertData?.targetIndex ?? base.length
                  const newTableBlock = { id: Date.now().toString(), type: 'table', content: { rows, cols } }
                  const newBlocks = [...base]
                  newBlocks.splice(targetIndex, 0, newTableBlock)
                  setBlocks(newBlocks)
                }}
              />
            )}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}

export default App
