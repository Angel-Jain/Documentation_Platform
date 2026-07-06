export function getPagePublishRequest(activePageId, activeWorkspaceId) {
  const isDraft = String(activePageId || '').startsWith('draft-')
  const baseUrl = `http://127.0.0.1:8000/workspaces/${activeWorkspaceId}/pages`
  const url = activePageId && !isDraft ? `${baseUrl}/${activePageId}` : `${baseUrl}/`
  const method = activePageId && !isDraft ? 'PUT' : 'POST'

  return { url, method }
}
