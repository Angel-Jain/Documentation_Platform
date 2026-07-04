import React, { useState } from 'react'
import { AlignLeft, AlignCenter, AlignRight, Link2, Copy, Trash2 } from 'lucide-react'

async function uploadMediaFile(file) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch('http://127.0.0.1:8000/uploads/', {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Failed to upload media')
  }

  const data = await response.json()
  return data.url
}

export default function MediaGallery({ initialUrl, onUpload, onDuplicate, onDelete }) {
  const [align, setAlign] = useState('center')
  const [linkUrl, setLinkUrl] = useState('')
  const [showLinkInput, setShowLinkInput] = useState(false)

  const handleFileChange = async (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      try {
        const url = await uploadMediaFile(file)
        onUpload(url)
      } catch (error) {
        console.error(error)
        alert('Failed to upload media file.')
      }
    }
  }

  const handleAddLink = (e) => {
    e.preventDefault()
    setShowLinkInput(false)
  }

  if (!initialUrl) {
    return (
      <div className="relative group border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors my-4">
        {onDelete && (
          <button 
            onClick={onDelete} 
            className="absolute top-2 right-2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
            title="Remove Media Block"
          >
            <Trash2 size={18} />
          </button>
        )}
        <div className="text-gray-500 mb-2">Drag and drop files here, or click to browse</div>
        <div className="text-xs text-gray-400 mb-4">Supported: PNG, JPG, JPEG, SVG, MP4, PDF</div>
        <label className="bg-[#0052CC] text-white px-4 py-2 rounded-md font-medium cursor-pointer hover:bg-blue-700 transition-colors shadow-sm inline-block">
          Browse Files
          <input type="file" className="hidden" accept="image/*,video/mp4,application/pdf" onChange={handleFileChange} />
        </label>
      </div>
    )
  }

  const alignmentClass = align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : 'mr-auto'

  const content = (
    <div className="relative group inline-block w-auto max-w-full">
      {/* Floating Toolbar */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center space-x-1 bg-white border border-gray-200 shadow-md rounded-lg p-1 z-20">
        <button onClick={() => setAlign('left')} title="Align Left" className={`p-1.5 rounded ${align === 'left' ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><AlignLeft size={16}/></button>
        <button onClick={() => setAlign('center')} title="Align Center" className={`p-1.5 rounded ${align === 'center' ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><AlignCenter size={16}/></button>
        <button onClick={() => setAlign('right')} title="Align Right" className={`p-1.5 rounded ${align === 'right' ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}><AlignRight size={16}/></button>
        
        <div className="w-px h-4 bg-gray-200 mx-1"></div>
        
        <div className="relative flex items-center">
          <button onClick={() => setShowLinkInput(!showLinkInput)} title="Add Link" className={`p-1.5 rounded ${linkUrl ? 'bg-blue-50 text-[#0052CC]' : 'text-gray-500 hover:bg-gray-100'}`}>
            <Link2 size={16}/>
          </button>
          {showLinkInput && (
            <form onSubmit={handleAddLink} className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white border border-gray-200 shadow-lg rounded-md p-2 flex space-x-2 z-30">
              <input 
                type="url" 
                placeholder="Paste link..." 
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="text-sm px-2 py-1 border border-gray-200 rounded outline-none focus:border-[#0052CC]"
                autoFocus
              />
              <button type="submit" className="bg-[#0052CC] text-white px-3 py-1 rounded text-sm font-medium hover:bg-blue-700">Save</button>
            </form>
          )}
        </div>

        <div className="w-px h-4 bg-gray-200 mx-1"></div>
        
        {onDuplicate && <button onClick={onDuplicate} title="Duplicate Image" className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#0052CC] rounded"><Copy size={16}/></button>}
        {onDelete && <button onClick={onDelete} title="Delete Image" className="p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-500 rounded"><Trash2 size={16}/></button>}
      </div>

      {/* Resizable Image Container */}
      <div className={`overflow-hidden resize-x max-w-full min-w-[150px] border-2 border-transparent hover:border-gray-200 rounded-lg transition-colors p-1 bg-white ${linkUrl ? 'ring-2 ring-blue-100 cursor-pointer' : ''}`}>
        <img src={initialUrl} alt="Uploaded media" className="w-full h-auto rounded pointer-events-none block" />
      </div>
    </div>
  )

  return (
    <div className={`my-6 flex ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start'}`}>
      {linkUrl ? (
        <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="inline-block max-w-full">
          {content}
        </a>
      ) : content}
    </div>
  )
}
