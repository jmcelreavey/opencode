import { describe, it, expect } from "bun:test"
import { createOpenaiCompatible } from "../src/openai-compatible-provider"

describe("openai-compatible-provider", () => {
  describe("normalizeBaseURL", () => {
    it("should strip /chat/completions from URL", () => {
      const provider = createOpenaiCompatible({
        baseURL: "https://api.example.com/v1/chat/completions",
      })

      const model = provider.chat("test-model")
      const url = model({ url: ({ path }) => path })

      // The URL should not have duplicate /chat/completions
      // The normalizeBaseURL should have stripped it
      expect(url.toString()).not.toContain("/chat/completions/chat/completions")
    })

    it("should strip /responses from URL", () => {
      const provider = createOpenaiCompatible({
        baseURL: "https://api.example.com/v1/responses",
      })

      const model = provider.responses("test-model")
      const url = model({ url: ({ path }) => path })

      expect(url.toString()).not.toContain("/responses/responses")
    })

    it("should strip /v1/chat/completions from URL", () => {
      const provider = createOpenaiCompatible({
        baseURL: "https://api.example.com/v1/chat/completions",
      })

      const model = provider.chat("test-model")
      const url = model({ url: ({ path }) => path })

      expect(url.toString()).not.toContain("/v1/chat/completions/chat/completions")
    })

    it("should not strip from correct base URL", () => {
      const provider = createOpenaiCompatible({
        baseURL: "https://api.example.com/v1",
      })

      const model = provider.chat("test-model")
      const url = model({ url: ({ path }) => path })

      // Should append path correctly
      expect(url.toString()).toContain("/chat/completions")
    })

    it("should handle URL without trailing slash", () => {
      const provider = createOpenaiCompatible({
        baseURL: "https://api.example.com/v1",
      })

      const model = provider.chat("test-model")
      const url = model({ url: ({ path }) => path })

      expect(url.toString()).toContain("/chat/completions")
    })
  })
})
