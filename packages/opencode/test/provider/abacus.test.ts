import { describe, it, expect } from "bun:test"
import { Provider } from "@/provider"

describe("abacus provider", () => {
  describe("custom loader", () => {
    it("should provide correct baseURL", async () => {
      const loader = Provider.CUSTOM_LOADERS["abacus"]
      if (!loader) {
        throw new Error("abacus loader not found")
      }

      const result = await loader({ id: "abacus", name: "Abacus", env: [], options: {}, models: {} })

      expect(result.autoload).toBe(false)
      expect(result.options?.baseURL).toBe("https://routellm.abacus.ai/v1")
    })

    it("should not override user-configured baseURL", async () => {
      const loader = Provider.CUSTOM_LOADERS["abacus"]
      if (!loader) {
        throw new Error("abacus loader not found")
      }

      const result = await loader({
        id: "abacus",
        name: "Abacus",
        env: [],
        options: {
          baseURL: "https://custom-proxy.example.com/v1",
        },
        models: {},
      })

      expect(result.options?.baseURL).toBe("https://custom-proxy.example.com/v1")
    })

    it("should provide getModel function for tool support", async () => {
      const loader = Provider.CUSTOM_LOADERS["abacus"]
      if (!loader) {
        throw new Error("abacus loader not found")
      }

      const result = await loader({ id: "abacus", name: "Abacus", env: [], options: {}, models: {} })

      expect(result.getModel).toBeDefined()
      expect(typeof result.getModel).toBe("function")
    })
  })
})
