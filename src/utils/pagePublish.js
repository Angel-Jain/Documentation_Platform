export function getPagePublishRequest(activePageId) {
  const isDraft = String(activePageId || '').startsWith('draft-')
  const url = activePageId && !isDraft ? `http://127.0.0.1:8000/pages/${activePageId}` : 'http://127.0.0.1:8000/pages/'
  const method = activePageId && !isDraft ? 'PUT' : 'POST'

  return { url, method }
}
