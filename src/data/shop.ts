// Shop details and catalogue. Edit this file to update the site.
export const SHOP = {
  name: "Archana's Bauble Knots",
  tagline: "Handmade crochet: accessories, home décor and gifts",
  closing: "Made with love, one stitch at a time",
  whatsappNumber: "919742992477", // country code + number, no + or spaces
  // Instagram links are hidden if this is left empty.
  instagramHandle: "crochetcollective2025",
}

// `about` adds which design (photo) the visitor was looking at and a link back to it.
// WhatsApp shows *stars* as bold.
export function waLink(itemName?: string, about?: { url: string; photo: number; count: number }) {
  const which = about && about.count > 1 ? ` (design ${about.photo + 1})` : ""
  const text = itemName
    ? `Hi! I like this one: *${itemName}*${which}. Is it available to order?${about ? `\n\n${about.url}` : ""}`
    : `Hi! I found your catalogue and wanted to ask about a custom order.`
  return `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`
}
export const igLink = SHOP.instagramHandle
  ? `https://instagram.com/${SHOP.instagramHandle}`
  : null

export type CategoryId = "festive" | "bags" | "gifts" | "home" | "flowers"

export const CATEGORIES: Record<CategoryId, { label: string; accent: string; accentDeep: string }> = {
  festive: { label: "Festive & Devotional", accent: "var(--color-indigo)", accentDeep: "var(--color-indigo-deep)" },
  bags: { label: "Bags & Purses", accent: "var(--color-mustard)", accentDeep: "var(--color-mustard-deep)" },
  gifts: { label: "Hair & Gifts", accent: "var(--color-plum)", accentDeep: "var(--color-plum-deep)" },
  home: { label: "Home & Desk", accent: "var(--color-sage)", accentDeep: "var(--color-sage-deep)" },
  flowers: { label: "Flowers", accent: "var(--color-rose)", accentDeep: "var(--color-rose-deep)" },
}

export type Product = {
  id: string
  name: string
  category: CategoryId
  desc: string
  // File names inside public/photos/, e.g. ["02-bags-1.webp", "02-bags-2.webp"].
  // With more than one, visitors swipe between them.
  photos?: string[]
  // Optional. Each shows on the card only when filled in.
  size?: string // e.g. "20 x 25 cm"
  colours?: string // e.g. "Any colour, or as shown"
  makingTime?: string // e.g. "5 to 7 days"
  priceFrom?: number // rupees, e.g. 450 shows as "from ₹450"
}

export const PRODUCTS: Product[] = [
  { id: "bandhanvar-beaded", name: "Floral & Beaded Bandhanvar", category: "festive", desc: "A door hanging with crochet flowers and beads.", photos: ["07-bandhanvar-flowers-1.webp", "07-bandhanvar-flowers-2.webp", "07-bandhanvar-flowers-3.webp"] },
  { id: "bandhanvar-gota", name: "Gota & Bell Bandhanvar", category: "festive", desc: "Red and yellow crochet door hanging with gota flowers and bells.", photos: ["bandhanvar-gota-bells-1.webp"] },
  { id: "bandhanvar-bells", name: "Pearl & Bell Bandhanvar", category: "festive", desc: "A bandhanvar with flowers, pearls and bells.", photos: ["08-bandhanvar-pearls-bells-1.webp", "08-bandhanvar-pearls-bells-2.webp"] },
  { id: "festive-hanging", name: "Festive Floral Hanging", category: "festive", desc: "Hangings with crochet flowers, pearls or coin trim.", photos: ["09-festive-1.webp", "09-festive-2.webp"] },
  { id: "santa", name: "Santa Ornament", category: "festive", desc: "A crocheted Santa to hang up for Christmas.", photos: ["09-festive-3.webp"] },
  { id: "devotional", name: "Laddu Gopal Outfits", category: "festive", desc: "Laddu Gopal style crochet outfits and decorative details.", photos: ["11-devotional-2.webp", "11-devotional-3.webp", "11-devotional-4.webp", "11-devotional-5.webp", "11-devotional-6.webp", "11-devotional-7.webp"] },
  { id: "striped-bag", name: "Striped Crochet Bag", category: "bags", desc: "Black and pastel stripes with a gold-tone chain.", photos: ["02-bags-1.webp", "02-bags-2.webp"] },
  { id: "potli-bag", name: "Floral Potli Bag", category: "bags", desc: "Floral potli bags with drawstrings and pearl details.", photos: ["03-potli-bags-1.webp", "03-potli-bags-3.webp"] },
  { id: "sling-bags", name: "Crochet Sling Bags", category: "bags", desc: "Little bags on a long crochet strap.", photos: ["03-potli-bags-4.webp", "03-potli-bags-5.webp", "03-potli-bags-2.webp"] },
  { id: "coin-purse", name: "Coin Purse", category: "bags", desc: "Small purses in pink and white stripes, plus five colourful designs.", photos: ["15-coin-purses-2.webp", "15-coin-purses-1.webp", "15-coin-purses-3.webp"] },
  { id: "bag-charms", name: "Bag Charms", category: "bags", desc: "Little crochet charms to clip onto a bag.", photos: ["13-bag-charms-2.webp", "13-bag-charms-1.webp"] },
  { id: "hair", name: "Hair Accessories", category: "gifts", desc: "Bows, round motifs and a pastel hairband.", photos: ["04-hair-accessories-2.webp", "04-hair-accessories-1.webp", "04-hair-accessories-3.webp", "04-hair-accessories-4.webp"] },
  { id: "pink-bow", name: "Pink Bow", category: "gifts", desc: "A crocheted pink bow.", photos: ["pink-bow.webp"] },
  { id: "rakhi", name: "Crochet Rakhi", category: "gifts", desc: "Handmade rakhi in four designs.", photos: ["14-rakhi-1.webp", "14-rakhi-2.webp"] },
  { id: "cushion", name: "Floral Textured Cushion", category: "home", desc: "A colourful textured cushion with floral accents.", photos: ["05-cushion-1.webp", "01-cover-1.webp"] },
  { id: "tealight", name: "Tealight Surrounds", category: "home", desc: "Crochet surrounds for tealights.", photos: ["10-tealights-4.webp", "10-tealights-1.webp", "10-tealights-2.webp", "10-tealights-3.webp"] },
  { id: "tissue-holder", name: "Floral Tissue Holder", category: "home", desc: "A crochet tissue holder with flowers.", photos: ["12-tissue-holder-1.webp"] },
  { id: "pen-holders", name: "Flower Pen Holders", category: "home", desc: "Crochet pen holders dressed with flowers.", photos: ["06-desk-1.webp", "06-desk-2.webp"] },
  { id: "sunflowers", name: "Sunflower Collection", category: "flowers", desc: "Crochet sunflowers that stay bright.", photos: ["16-sunflowers-3.webp", "16-sunflowers-2.webp", "16-sunflowers-1.webp", "16-sunflowers-4.webp", "16-sunflowers-5.webp"] },
  { id: "roses", name: "Rose Bouquet", category: "flowers", desc: "Crochet roses in a brass or ceramic vase. Vases and designs may vary.", photos: ["17-roses-1.webp", "17-roses-2.webp"] },
]
