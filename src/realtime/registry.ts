import { HyperliquidWsProvider } from './hyperliquid/HyperliquidWsProvider.js'
import type { WsProviderFactory } from './types.js'

/**
 * Internal registry of WebSocket provider factories, keyed by provider name
 * (matches `Provider.key` from the backend's `/providers` response).
 *
 * Not exported directly — consumers interact via `PerpsWsClient`, which calls
 * `getWsProviderFactory` during `initProvider`. Adding a new provider means
 * adding an entry here and implementing the corresponding `WsProvider` class.
 */
const factories: Record<string, WsProviderFactory> = {
  hyperliquid: (ctx) => new HyperliquidWsProvider(ctx),
}

/**
 * Resolve the factory for a given provider key. Throws a clear error if no
 * factory is registered — previously, an unknown key silently instantiated
 * `HyperliquidWsProvider`, which would then fail opaquely when it tried to
 * speak Hyperliquid's message format to a different DEX's WebSocket.
 */
export function getWsProviderFactory(key: string): WsProviderFactory {
  const factory = factories[key]
  if (!factory) {
    const known = Object.keys(factories).join(', ') || '(none)'
    throw new Error(
      `No WebSocket provider registered for key '${key}'. Known: ${known}`
    )
  }
  return factory
}
