import { describe, expect, it, vi } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import App from "@/App"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { CATEGORIES, PRODUCTS, SHOP } from "@/data/shop"
import { photoSet } from "@/lib/photos"

describe("catalogue", () => {
  it("shows every item with its own WhatsApp enquiry link", () => {
    render(<App />)
    for (const p of PRODUCTS) {
      expect(screen.getByRole("heading", { level: 3, name: p.name })).toBeTruthy()
      const link = screen.getByRole("link", { name: `Enquire on WhatsApp about ${p.name}` }) as HTMLAnchorElement
      const url = new URL(link.href)
      expect(url.host).toBe("wa.me")
      expect(url.pathname).toBe(`/${SHOP.whatsappNumber}`)
      expect(url.searchParams.get("text")).toBe(`Hi! I'm interested in the ${p.name}.`)
      expect(link.target).toBe("_blank")
      expect(link.rel).toContain("noopener")
    }
  })

  it("has a filter button only for categories that have items", () => {
    render(<App />)
    const group = screen.getByRole("group", { name: "Filter by category" })
    for (const [id, c] of Object.entries(CATEGORIES)) {
      const used = PRODUCTS.some((p) => p.category === id)
      expect(within(group).queryByRole("button", { name: c.label }) !== null).toBe(used)
    }
  })

  it("filters to one category", async () => {
    const user = userEvent.setup()
    render(<App />)
    // Use whichever category the first item is in, so the test keeps working as items change.
    const id = PRODUCTS[0].category
    const count = PRODUCTS.filter((p) => p.category === id).length
    await user.click(screen.getByRole("button", { name: CATEGORIES[id].label }))
    expect(screen.getByRole("button", { name: CATEGORIES[id].label }).getAttribute("aria-pressed")).toBe("true")
    expect(await screen.findByText(`${count} ${count === 1 ? "piece" : "pieces"}`)).toBeTruthy()
  })

  it("opens and closes the photo viewer", async () => {
    const user = userEvent.setup()
    render(<App />)
    const first = PRODUCTS[0]
    const n = first.photos!.length
    await user.click(screen.getByRole("group", { name: `${first.name}, ${n > 1 ? `${n} photos` : "photo"}. Press Enter to enlarge.` }))
    const viewer = screen.getByRole("dialog", { name: `${first.name} photos` })
    expect(within(viewer).getAllByRole("img").length).toBe(first.photos!.length)
    await user.click(within(viewer).getByRole("button", { name: "Close photos" }))
    expect(screen.queryByRole("dialog")).toBeNull()
  })
})

describe("photos", () => {
  it("shows a thumbnail for every photo of a piece, and marks the one picked", async () => {
    const user = userEvent.setup()
    render(<App />)
    const product = PRODUCTS.find((p) => (p.photos?.length ?? 0) > 1)!
    const rail = screen.getByRole("group", { name: `Photos of ${product.name}` })
    const thumbs = within(rail).getAllByRole("button")
    expect(thumbs).toHaveLength(product.photos!.length)
    expect(thumbs[0].getAttribute("aria-pressed")).toBe("true")
    await user.click(thumbs[1])
    expect(thumbs[1].getAttribute("aria-pressed")).toBe("true")
    expect(thumbs[0].getAttribute("aria-pressed")).toBe("false")
    // A piece with one photo has no thumbnail row.
    const single = PRODUCTS.find((p) => p.photos?.length === 1)
    if (single) expect(screen.queryByRole("group", { name: `Photos of ${single.name}` })).toBeNull()
  })

  it("leaves out AVIF when a photo has no copies yet", () => {
    const set = photoSet("not-processed-yet.webp", "/")
    expect(set.src).toBe("/photos/not-processed-yet.webp")
    expect(set.avifSrc).toBeUndefined()
    expect(set.avifSrcSet).toBeUndefined()
  })
})

describe("error page", () => {
  it("shows contact links instead of a blank screen", () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    const Broken = () => {
      throw new Error("boom")
    }
    render(
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>,
    )
    expect(screen.getByRole("button", { name: "Reload the page" })).toBeTruthy()
    expect((screen.getByRole("link", { name: "Message on WhatsApp" }) as HTMLAnchorElement).href).toContain(`wa.me/${SHOP.whatsappNumber}`)
  })
})
