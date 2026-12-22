import { beforeEach, describe, expect, it, vi } from "vitest"
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import App from "@/App"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { CATEGORIES, PRODUCTS, SHOP } from "@/data/shop"
import { ProductCard } from "@/components/ProductCard"
import { itemUrl, readAddress, readHash } from "@/lib/links"
import { photoSet } from "@/lib/photos"

beforeEach(() => window.history.replaceState(null, "", "/"))

describe("catalogue", () => {
  it("shows every item with its own WhatsApp enquiry link", () => {
    render(<App />)
    for (const p of PRODUCTS) {
      expect(screen.getByRole("heading", { level: 3, name: p.name })).toBeTruthy()
      const link = screen.getByRole("link", { name: `Enquire on WhatsApp about ${p.name}` }) as HTMLAnchorElement
      const url = new URL(link.href)
      const n = p.photos?.length ?? 0
      expect(url.host).toBe("wa.me")
      expect(url.pathname).toBe(`/${SHOP.whatsappNumber}`)
      expect(url.searchParams.get("text")).toBe(`Hi! I like this one: *${p.name}*${n > 1 ? " (design 1)" : ""}. Is it available to order?\n\n${itemUrl(p.id)}`)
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

describe("shared links", () => {
  const many = PRODUCTS.find((p) => (p.photos?.length ?? 0) > 1)!

  it("reads category and item addresses, and ignores anything else", () => {
    expect(readHash(`#${many.category}`)).toEqual({ category: many.category })
    expect(readHash(`#${many.id}`)).toEqual({ item: many.id, photo: 0 })
    // The first links shared looked like this.
    expect(readHash(`#item-${many.id}`)).toEqual({ item: many.id, photo: 0 })
    expect(readHash(`#item-${many.id}/2`)).toEqual({ item: many.id, photo: 1 })
    expect(readHash(`#item-${many.id}/99`)).toEqual({ item: many.id, photo: many.photos!.length - 1 })
    for (const other of ["", "#catalogue", "#top", "#item-nope", "#toString"]) expect(readHash(other)).toBeNull()
    expect(readAddress(new URL(itemUrl(many.id, 1)))).toEqual({ item: many.id, photo: 1 })
  })

  it("opens on the category in the address, and keeps the address in step", async () => {
    const user = userEvent.setup()
    const { label } = CATEGORIES[many.category]
    window.history.replaceState(null, "", `/#${many.category}`)
    render(<App />)
    expect(screen.getByRole("button", { name: label }).getAttribute("aria-pressed")).toBe("true")
    await user.click(screen.getByRole("button", { name: "All pieces" }))
    expect(window.location.hash).toBe("")
    await user.click(screen.getByRole("button", { name: label }))
    expect(window.location.hash).toBe(`#${many.category}`)
  })

  it("leaves the page of one piece when a category is picked", async () => {
    window.history.replaceState(null, "", itemUrl(many.id))
    render(<App />)
    await userEvent.setup().click(screen.getByRole("button", { name: CATEGORIES[many.category].label }))
    expect(window.location.pathname + window.location.hash).toBe(`${import.meta.env.BASE_URL}#${many.category}`)
  })

  it("names the photo from the address in the WhatsApp message", () => {
    window.history.replaceState(null, "", itemUrl(many.id, 1))
    render(<App />)
    const link = screen.getByRole("link", { name: `Enquire on WhatsApp about ${many.name}` }) as HTMLAnchorElement
    const text = new URL(link.href).searchParams.get("text")
    expect(text).toContain("(design 2)")
    expect(text).toContain(`/${many.id}/2/`)
  })
})

describe("photo viewer and Back", () => {
  const open = async () => {
    const first = PRODUCTS[0]
    render(<App />)
    await userEvent.setup().click(screen.getByRole("group", { name: new RegExp(`^${first.name}, .*Press Enter`) }))
    expect(window.history.state).toEqual({ viewer: true })
  }

  it("closes when the visitor presses Back", async () => {
    await open()
    window.history.back()
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(window.history.state).toBeNull()
  })

  it("leaves no extra Back step when closed with the X", async () => {
    await open()
    await userEvent.setup().click(screen.getByRole("button", { name: "Close photos" }))
    await waitFor(() => expect(window.history.state).toBeNull())
  })
})

describe("cards", () => {
  it("tries a photo again before giving up on it", () => {
    vi.useFakeTimers()
    try {
      const single = PRODUCTS.find((p) => p.photos?.length === 1)!
      render(<ProductCard product={single} index={0} />)
      for (const wait of [1500, 5000]) {
        fireEvent.error(screen.getByRole("img"))
        expect(screen.queryByRole("img")).toBeNull()
        act(() => void vi.advanceTimersByTime(wait))
        expect(screen.getByRole("img")).toBeTruthy()
      }
      fireEvent.error(screen.getByRole("img"))
      act(() => void vi.advanceTimersByTime(60_000))
      expect(screen.queryByRole("img")).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it("shows only the details that are filled in", () => {
    const { size: _s, colours: _c, makingTime: _m, priceFrom: _p, ...plain } = PRODUCTS[0]
    const { unmount } = render(<ProductCard product={plain} index={0} />)
    expect(screen.queryByText("Size")).toBeNull()
    unmount()
    render(<ProductCard product={{ ...plain, size: "20 x 25 cm", priceFrom: 1450 }} index={0} />)
    expect(screen.getByText("20 x 25 cm")).toBeTruthy()
    expect(screen.getByText("from ₹1,450")).toBeTruthy()
    expect(screen.queryByText("Colours")).toBeNull()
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
