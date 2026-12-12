// Shop details and catalogue. Edit this file to update the site.
export const SHOP = {
  name: "Archana's Bauble Knots",
  tagline: "Handmade crochet: accessories, home décor and gifts",
  closing: "Made with love, one stitch at a time",
  whatsappNumber: "919742992477", // country code + number, no + or spaces
  // TODO: Instagram handle not known yet. Instagram links stay hidden while this is empty.
  instagramHandle: "",
}

export function waLink(itemName?: string) {
  const text = itemName
    ? `Hi! I'm interested in the ${itemName}.`
    : `Hi! I found your catalogue and wanted to ask about a custom order.`
  return `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`
}
export const igLink = SHOP.instagramHandle
  ? `https://instagram.com/${SHOP.instagramHandle}`
  : null

export type CategoryId =
  | "desk"
  | "fashion"
  | "home"
  | "festive"
  | "cosy"
  | "devotional"
  | "beauty"
  | "gifts"
  | "floral"

export const CATEGORIES: Record<CategoryId, { label: string; accent: string; accentDeep: string }> = {
  desk: { label: "Desk Accessories", accent: "var(--color-rose)", accentDeep: "var(--color-rose-deep)" },
  fashion: { label: "Fashion", accent: "var(--color-mustard)", accentDeep: "var(--color-mustard-deep)" },
  home: { label: "Home", accent: "var(--color-sage)", accentDeep: "var(--color-sage-deep)" },
  festive: { label: "Festive Decor", accent: "var(--color-indigo)", accentDeep: "var(--color-indigo-deep)" },
  cosy: { label: "Cosy Corners", accent: "var(--color-rose)", accentDeep: "var(--color-rose-deep)" },
  devotional: { label: "Devotional Craft", accent: "var(--color-mustard)", accentDeep: "var(--color-mustard-deep)" },
  beauty: { label: "Everyday Beauty", accent: "var(--color-sage)", accentDeep: "var(--color-sage-deep)" },
  gifts: { label: "Handmade Gifts", accent: "var(--color-indigo)", accentDeep: "var(--color-indigo-deep)" },
  floral: { label: "Floral Decor", accent: "var(--color-rose)", accentDeep: "var(--color-rose-deep)" },
}

export type Product = {
  id: string
  name: string
  category: CategoryId
  desc: string
  // File names inside public/photos/, e.g. ["02-bags-1.jpg", "02-bags-2.jpg"].
  // With more than one, visitors swipe between them.
  photos?: string[]
}

export const PRODUCTS: Product[] = [
  { id: "pen-holders", name: "Flower Pen Holders", category: "desk", desc: "Crochet pen holders dressed with flowers." },
  { id: "pink-bow", name: "Pink Bow", category: "desk", desc: "A crocheted pink bow." },
  { id: "striped-bag", name: "Striped Crochet Bag", category: "fashion", desc: "Black and pastel stripes with a gold-tone chain." },
  { id: "potli-bag", name: "Floral Potli Bag", category: "fashion", desc: "A floral potli with a pearl handle." },
  { id: "hair", name: "Hair Accessories", category: "fashion", desc: "Bows, round motifs and a pastel hairband." },
  { id: "cushion", name: "Floral Textured Cushion", category: "home", desc: "A colourful textured cushion with floral accents." },
  { id: "bandhanvar-beaded", name: "Floral & Beaded Bandhanvar", category: "festive", desc: "A door hanging with crochet flowers and beads." },
  { id: "bandhanvar-bells", name: "Pearl & Bell Bandhanvar", category: "festive", desc: "A bandhanvar with flowers, pearls and bells." },
  { id: "festive-hanging", name: "Festive Floral Hanging", category: "festive", desc: "A floral hanging finished with coin trim." },
  { id: "santa", name: "Santa Ornament", category: "festive", desc: "A crocheted Santa to hang up for Christmas." },
  { id: "tealight", name: "Tealight Surrounds", category: "cosy", desc: "Crochet surrounds for tealights." },
  { id: "devotional", name: "Laddu Gopal Outfits", category: "devotional", desc: "Laddu Gopal style crochet outfits and decorative details." },
  { id: "tissue-holder", name: "Floral Tissue Holder", category: "beauty", desc: "A crochet tissue holder with flowers." },
  { id: "bag-charms", name: "Bag Charms", category: "gifts", desc: "Little crochet charms to clip onto a bag." },
  { id: "rakhi", name: "Crochet Rakhi", category: "gifts", desc: "Handmade rakhi in four designs." },
  { id: "coin-purse", name: "Coin Purse", category: "gifts", desc: "Small purses in pink and white stripes, plus five colourful designs." },
  { id: "sunflowers", name: "Sunflower Collection", category: "floral", desc: "Crochet sunflowers that stay bright." },
  { id: "roses", name: "Rose Bouquet", category: "floral", desc: "Crochet roses in a brass or ceramic vase. Vases and designs may vary." },
]
