import test from 'node:test'
import assert from 'node:assert/strict'
import { getPagePublishRequest } from './pagePublish.js'

test('uses POST for draft pages', () => {
  const request = getPagePublishRequest('draft-123', 'ws-abc')

  assert.equal(request.method, 'POST')
  assert.equal(request.url, 'http://127.0.0.1:8000/workspaces/ws-abc/pages/')
})

test('uses PUT for saved pages', () => {
  const request = getPagePublishRequest('page-456', 'ws-abc')

  assert.equal(request.method, 'PUT')
  assert.equal(request.url, 'http://127.0.0.1:8000/workspaces/ws-abc/pages/page-456')
})
