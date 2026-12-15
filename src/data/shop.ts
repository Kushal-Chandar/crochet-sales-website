// Shop details and catalogue. Edit this file to update the site.
export const SHOP = {
  name: "Archana's Bauble Knots",
  tagline: "Handmade crochet: accessories, home décor and gifts",
  closing: "Made with love, one stitch at a time",
  whatsappNumber: "919742992477", // country code + number, no + or spaces
  // Instagram links are hidden if this is left empty.
  instagramHandle: "crochetcollective2025",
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
  // File names inside public/photos/, e.g. ["02-bags-1.webp", "02-bags-2.webp"].
  // With more than one, visitors swipe between them.
  photos?: string[]
}

export const PRODUCTS: Product[] = [
  { id: "pen-holders", name: "Flower Pen Holders", category: "desk", desc: "Crochet pen holders dressed with flowers.", photos: ["06-desk-1.webp", "06-desk-2.webp"] },
  { id: "pink-bow", name: "Pink Bow", category: "desk", desc: "A crocheted pink bow.", photos: ["pink-bow.webp"] },
  { id: "striped-bag", name: "Striped Crochet Bag", category: "fashion", desc: "Black and pastel stripes with a gold-tone chain.", photos: ["02-bags-1.webp", "02-bags-2.webp"] },
  { id: "potli-bag", name: "Floral Potli Bag", category: "fashion", desc: "Floral potli bags with drawstrings and pearl details.", photos: ["03-potli-bags-1.webp", "03-potli-bags-3.webp"] },
  { id: "sling-bags", name: "Crochet Sling Bags", category: "fashion", desc: "Little bags on a long crochet strap.", photos: ["03-potli-bags-4.webp", "03-potli-bags-5.webp", "03-potli-bags-2.webp"] },
  { id: "hair", name: "Hair Accessories", category: "fashion", desc: "Bows, round motifs and a pastel hairband.", photos: ["04-hair-accessories-2.webp", "04-hair-accessories-1.webp", "04-hair-accessories-3.webp", "04-hair-accessories-4.webp"] },
  { id: "cushion", name: "Floral Textured Cushion", category: "home", desc: "A colourful textured cushion with floral accents.", photos: ["05-cushion-1.webp", "01-cover-1.webp"] },
  { id: "bandhanvar-beaded", name: "Floral & Beaded Bandhanvar", category: "festive", desc: "A door hanging with crochet flowers and beads.", photos: ["07-bandhanvar-flowers-2.webp", "07-bandhanvar-flowers-1.webp", "07-bandhanvar-flowers-3.webp"] },
  { id: "bandhanvar-gota", name: "Gota & Bell Bandhanvar", category: "festive", desc: "Red and yellow crochet door hanging with gota flowers and bells.", photos: ["bandhanvar-gota-bells-1.webp"] },
  { id: "bandhanvar-bells", name: "Pearl & Bell Bandhanvar", category: "festive", desc: "A bandhanvar with flowers, pearls and bells.", photos: ["08-bandhanvar-pearls-bells-1.webp", "08-bandhanvar-pearls-bells-2.webp"] },
  { id: "festive-hanging", name: "Festive Floral Hanging", category: "festive", desc: "Hangings with crochet flowers, pearls or coin trim.", photos: ["09-festive-1.webp", "09-festive-2.webp"] },
  { id: "santa", name: "Santa Ornament", category: "festive", desc: "A crocheted Santa to hang up for Christmas.", photos: ["09-festive-3.webp"] },
  { id: "tealight", name: "Tealight Surrounds", category: "cosy", desc: "Crochet surrounds for tealights.", photos: ["10-tealights-4.webp", "10-tealights-1.webp", "10-tealights-2.webp", "10-tealights-3.webp"] },
  { id: "devotional", name: "Laddu Gopal Outfits", category: "devotional", desc: "Laddu Gopal style crochet outfits and decorative details.", photos: ["11-devotional-2.webp", "11-devotional-3.webp", "11-devotional-4.webp", "11-devotional-5.webp", "11-devotional-6.webp", "11-devotional-7.webp"] },
  { id: "tissue-holder", name: "Floral Tissue Holder", category: "beauty", desc: "A crochet tissue holder with flowers.", photos: ["12-tissue-holder-1.webp"] },
  { id: "bag-charms", name: "Bag Charms", category: "gifts", desc: "Little crochet charms to clip onto a bag.", photos: ["13-bag-charms-2.webp", "13-bag-charms-1.webp"] },
  { id: "rakhi", name: "Crochet Rakhi", category: "gifts", desc: "Handmade rakhi in four designs.", photos: ["14-rakhi-1.webp", "14-rakhi-2.webp"] },
  { id: "coin-purse", name: "Coin Purse", category: "gifts", desc: "Small purses in pink and white stripes, plus five colourful designs.", photos: ["15-coin-purses-2.webp", "15-coin-purses-1.webp", "15-coin-purses-3.webp"] },
  { id: "sunflowers", name: "Sunflower Collection", category: "floral", desc: "Crochet sunflowers that stay bright.", photos: ["16-sunflowers-3.webp", "16-sunflowers-2.webp", "16-sunflowers-1.webp", "16-sunflowers-4.webp", "16-sunflowers-5.webp"] },
  { id: "roses", name: "Rose Bouquet", category: "floral", desc: "Crochet roses in a brass or ceramic vase. Vases and designs may vary.", photos: ["17-roses-1.webp", "17-roses-2.webp"] },
]
