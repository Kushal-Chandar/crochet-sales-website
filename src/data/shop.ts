// Edit these to go live — no other file needs to change.
export const SHOP = {
  name: "Hook & Home",
  whatsappNumber: "911234567890", // country code + number, no + or spaces
  instagramHandle: "hookandhome",
  facebookPage: "hookandhome",
}

export function waLink(itemName?: string) {
  const text = itemName
    ? `Hi! I'm interested in the ${itemName}.`
    : `Hi! I found your catalogue and wanted to ask about a custom order.`
  return `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`
}
export const igLink = `https://instagram.com/${SHOP.instagramHandle}`
export const fbLink = `https://facebook.com/${SHOP.facebookPage}`

export type CategoryId =
  | "purses"
  | "charms"
  | "flowers"
  | "weaving"
  | "amigurumi"
  | "home"
  | "accessories"

export const CATEGORIES: Record<CategoryId, { label: string; accent: string; accentDeep: string }> = {
  purses: { label: "Purses & Bags", accent: "var(--color-rose)", accentDeep: "var(--color-rose-deep)" },
  charms: { label: "Bag Charms", accent: "var(--color-mustard)", accentDeep: "var(--color-mustard-deep)" },
  flowers: { label: "Flowers", accent: "var(--color-sage)", accentDeep: "var(--color-sage-deep)" },
  weaving: { label: "Wall Weaves", accent: "var(--color-indigo)", accentDeep: "var(--color-indigo-deep)" },
  amigurumi: { label: "Amigurumi", accent: "var(--color-rose)", accentDeep: "var(--color-rose-deep)" },
  home: { label: "Home", accent: "var(--color-indigo)", accentDeep: "var(--color-indigo-deep)" },
  accessories: { label: "Accessories", accent: "var(--color-mustard)", accentDeep: "var(--color-mustard-deep)" },
}

export type Stock = "made to order" | "ready to ship"

export type Product = {
  id: string
  name: string
  category: CategoryId
  material: string
  price: number
  stock: Stock
  desc: string
}

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Scalloped Crossbody", category: "purses", material: "cotton", price: 1450, stock: "made to order", desc: "A shell-stitched flap purse with a woven strap, sized for a phone and cards." },
  { id: "p2", name: "Market Tote", category: "purses", material: "jute", price: 950, stock: "ready to ship", desc: "Sturdy jute-cotton blend tote for the vegetable run or the beach." },
  { id: "p3", name: "Petite Clutch", category: "purses", material: "cotton", price: 780, stock: "made to order", desc: "Evening-sized clutch with a shell-edge flap and a hidden magnetic clasp." },
  { id: "c1", name: "Strawberry Charm", category: "charms", material: "cotton", price: 220, stock: "ready to ship", desc: "A tiny crocheted strawberry on a clip, for bags that need a little more personality." },
  { id: "c2", name: "Tassel Trio Charm", category: "charms", material: "wool", price: 190, stock: "ready to ship", desc: "Three chunky wool tassels twisted onto a brass ring." },
  { id: "c3", name: "Mini Granny Square Charm", category: "charms", material: "cotton", price: 180, stock: "ready to ship", desc: "A single granny square, folded and stitched into a keychain-sized charm." },
  { id: "f1", name: "Sunflower Stem", category: "flowers", material: "cotton", price: 260, stock: "made to order", desc: "A single long-stemmed crochet sunflower for a vase that never wilts." },
  { id: "f2", name: "Wildflower Bunch", category: "flowers", material: "cotton", price: 620, stock: "made to order", desc: "Five mixed blooms bundled with twine, ready to hand over as-is." },
  { id: "f3", name: "Daisy Hair Clip Set", category: "flowers", material: "cotton", price: 340, stock: "ready to ship", desc: "Three daisy clips in a row, small enough for a fringe or a bag strap." },
  { id: "w1", name: "Sunrise Wall Weave", category: "weaving", material: "wool & cotton", price: 2100, stock: "made to order", desc: "A hand-woven wall hanging on a driftwood dowel, warm rose through indigo." },
  { id: "w2", name: "Fringed Table Runner", category: "weaving", material: "cotton", price: 1350, stock: "made to order", desc: "Hand-woven runner with a long knotted fringe on both ends." },
  { id: "a1", name: "Bramble the Bear", category: "amigurumi", material: "wool", price: 650, stock: "made to order", desc: "A round, slightly lopsided bear with embroidered eyes and a hand-tied bow." },
  { id: "a2", name: "Cloudberry Booties", category: "amigurumi", material: "wool", price: 380, stock: "made to order", desc: "Soft baby booties with a ribbed cuff, made in a weekend so they arrive in time." },
  { id: "h1", name: "Granny Square Throw", category: "home", material: "wool", price: 3200, stock: "made to order", desc: "A lap-sized throw of forty-eight granny squares, joined and edged by hand." },
  { id: "h2", name: "Scallop Coaster Set", category: "home", material: "cotton", price: 420, stock: "ready to ship", desc: "Four shell-stitched coasters that match the crossbody's edge." },
  { id: "h3", name: "Trailing Ivy Plant Hanger", category: "home", material: "jute", price: 480, stock: "ready to ship", desc: "A macrame-style jute hanger sized for a 6-inch pot." },
  { id: "ac1", name: "Chunky Scrunchie Trio", category: "accessories", material: "wool", price: 320, stock: "ready to ship", desc: "Three oversized scrunchies in warm, mismatched skeins." },
  { id: "ac2", name: "Woven Phone Pouch", category: "accessories", material: "cotton", price: 450, stock: "made to order", desc: "A snug crossbody pouch woven to fit most phones, with a card slot on the back." },
]
