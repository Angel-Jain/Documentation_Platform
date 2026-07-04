import test from 'node:test'
import assert from 'node:assert/strict'
import { filterPagesByQuery } from './searchPages.js'

test('filters pages by title and workspace name', () => {
  const pages = [
    { id: '1', title: 'Roadmap', workspace_id: 'ws-1' },
    { id: '2', title: 'Sprint Notes', workspace_id: 'ws-2' },
  ]
  const workspaces = [
    { id: 'ws-1', name: 'Product' },
    { id: 'ws-2', name: 'Engineering' },
  ]

  assert.deepEqual(filterPagesByQuery(pages, workspaces, 'road'), [pages[0]])
  assert.deepEqual(filterPagesByQuery(pages, workspaces, 'engineering'), [pages[1]])
  assert.deepEqual(filterPagesByQuery(pages, workspaces, 'notes'), [pages[1]])
})

test('returns all pages for empty queries', () => {
  const pages = [{ id: '1', title: 'Alpha', workspace_id: 'ws-1' }]
  const workspaces = [{ id: 'ws-1', name: 'Workspace' }]

  assert.deepEqual(filterPagesByQuery(pages, workspaces, ''), pages)
  assert.deepEqual(filterPagesByQuery(pages, workspaces, '   '), pages)
})
