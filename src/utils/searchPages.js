export function filterPagesByQuery(pages, workspaces, query) {
  const trimmedQuery = query?.trim().toLowerCase() || ''

  if (!trimmedQuery) {
    return pages
  }

  const workspaceMap = new Map(workspaces.map((workspace) => [workspace.id, workspace.name || '']))

  return pages.filter((page) => {
    const title = (page.title || '').toLowerCase()
    const workspaceName = (workspaceMap.get(page.workspace_id) || '').toLowerCase()
    return title.includes(trimmedQuery) || workspaceName.includes(trimmedQuery)
  })
}
