import {setupWorker} from 'msw'
import {handlers} from './server-handlers'

const baseUrl = process.env.REACT_APP_BASE_URL || '/'
const fullUrl = new URL(baseUrl, window.location.origin)

const server = setupWorker(...handlers)

server.start({
  quiet: true,
  onUnhandledRequest: 'bypass',
  serviceWorker: {
    url: fullUrl.pathname + 'mockServiceWorker.js',
  },
})

export * from 'msw'
export {server}
