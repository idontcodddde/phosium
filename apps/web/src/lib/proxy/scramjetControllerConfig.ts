import { config as defaultControllerConfig, type Config } from "@mercuryworkshop/scramjet-controller";

/**
 * Builds the Scramjet `Controller` `config`.
 *
 * The controller `codec` is the shared URL codec, so Scramjet frames decode
 * proxied addresses with the same `encode`/`decode` used by Ultraviolet and
 * the proxy config (round-trip safe, never emits `?` or `#`, empty input
 * stays empty, and corrupt input cannot crash decoding).
 */
export function createScramjetControllerConfig(): Partial<Config> {
  return {
    ...defaultControllerConfig,
    prefix: "/service/",
    scramjetPath: "/scramjet/scramjet.js",
    injectPath: "/controller/controller.inject.js",
    wasmPath: "/scramjet/scramjet.wasm",
  };
}
