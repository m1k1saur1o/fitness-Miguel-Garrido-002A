import { TestEnvironment } from 'jest-environment-jsdom'

// jsdom no incluye estas APIs web y MSW las necesita: se usan las de Node.
const nodeGlobals = {
  AbortController,
  AbortSignal,
  BroadcastChannel,
  Headers,
  ReadableStream,
  Request,
  Response,
  TextDecoder,
  TextEncoder,
  TransformStream,
  WritableStream,
  fetch,
  structuredClone,
}

export default class FetchJSDOMEnvironment extends TestEnvironment {
  constructor(...args) {
    super(...args)
    Object.assign(this.global, nodeGlobals)
  }

  // Evita la condición "browser": las pruebas cargan la versión de Node de MSW.
  exportConditions() {
    return []
  }
}
