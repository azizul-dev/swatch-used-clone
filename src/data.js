export const SITE = 'https://swatchvintage.nl'
export const img = (file, width = 700) =>
  `${SITE}/cdn/shop/files/${file}${file.includes('?') ? '&' : '?'}width=${width}`

export const colors = [
  ['Red', '#c8302c', 'Bold vintage Swatches with iconic red details.'],
  ['Blue', '#2f5ea8', 'Cool vintage Swatches with timeless blue tones.'],
  ['Black', '#161616', 'Clean vintage Swatches with bold black details.'],
  ['White', '#ffffff', 'Minimal vintage Swatches with soft white tones.'],
  ['Green', '#2e8b57', 'Playful vintage Swatches with fresh green details.'],
  ['Pink', '#e77aa4', 'Cool classic tones for timeless collectors.'],
]

export const moods = [
  { name: 'Classic', color: '#ffb000', tilt: -2, wide: true, pic: 'ChatGPT_Image_Jul_11_2026_12_47_45_PM.png?v=1783767684',
    text: 'Discover timeless Swatch designs with clean lines, balanced colors, and lasting appeal. Our Classic collection brings together carefully selected pre-owned watches from over 43 years of Swatch history.' },
  { name: 'Bold', color: '#ff3b4f', tilt: 2.4, pic: 'WhatsApp_Image_2026-07-11_at_8.14.31_PM.jpg?v=1783919411',
    text: 'Explore Swatch designs with strong personality and unmistakable presence. The Bold collection features carefully selected pre-owned watches with vibrant colors, confident shapes, and collector-worthy details.' },
  { name: 'Funky', color: '#a855f7', tilt: 2, pic: 'content_6.png?v=1783761778',
    text: 'Discover Swatch designs with an energetic, sport-inspired look, with bold straps, fresh colors, and dynamic styling from different Swatch eras.' },
  { name: 'Sporty', color: '#16c766', tilt: -2.2, wide: true, pic: 'content_7_ebc0930a-eb8c-43fe-b411-d9e547f7ef9c.png?v=1783762705',
    text: 'Discover Swatch designs with an energetic, active-inspired look. The Sporty collection features bold straps, fresh colors, and collectible pieces from different eras of Swatch history.' },
]

export const collections = [
  ['Discover New in Box Swatches', 'Explore original Swatch watches in new, unworn condition.', 'Explore New in Box', 'content_23_fc9e4f89-946d-4194-9af7-a32f675186f9.png?v=1784457407'],
  ['Complete Your Swatch', 'Replacement straps and accessories.', 'Explore Collection', '5e11e52c-28ab-4b79-97d3-06900071.png?v=1784110171'],
  ['Swatch Care', 'Simple care tips to keep your Swatch looking its best.', 'Care Guide', 'content_26_7c53baa4-316c-478d-a417-3880099758d3.png?v=1784632716'],
]

export const perks = [
  ['about-icon-2.png?v=1742794627', 'Rare Finds, Carefully Curated', 'Authentic vintage Swatch watches selected for their character, rarity, and unique story.'],
  ['about-icon-1.png?v=1742794627', "80s & 90s Swatch Memories", 'Discover iconic designs from the decades that made Swatch a cultural symbol.'],
  ['about-icon-3.png?v=1742794627', 'A Story On Your Wrist', 'Every pre-owned Swatch carries history, personality, and a new journey ahead.'],
]

export const arrivals = [
  ['Midi Pop Swatch KEEP ME WARM PMN114 (2003)', '11,700.00', 'Bazaart_2026-11-25_182345.jpg?v=1795628598'],
  ['Swatch Gent Flex STOPLIGHT GY402 (1990)', '12,200.00', 'Bazaart_2026-10-26_124500.jpg?v=1793023485'],
  ['Swatch Gent LINES IN THE SKY - New York City GZ209 (2009)', '9,500.00', 'Bazaart_2026-09-28_220046.jpg?v=1795628699'],
  ['Swatch Gent PROSPEROUS FISH GB226 (2005)', '10,800.00', 'Bazaart_08E82724-42CB-4C89-A902-799603887AC4.png?v=1787646075'],
  ['Swatch Scuba Libre LEMON PROFOND SUUJ101 (2013)', '10,800.00', 'SwatchLEMONPROFONDSUUJ101.png?v=1787646590'],
  ['Swatch Gent SIR SWATCH GB111 (1986)', '24,500.00', 'Swatch_Gent_1986_Sir_Swatch_GB111.png?v=1787641907'],
  ['Swatch Gent DIA DE MUERTO GZ269 (2018)', '13,000.00', 'SwatchDiadeMuertosGZ269.png?v=1787644256'],
]

export const reviews = [
  ['Amy', 'Vintage Collector', 'The Russian Treasury Swatch is gorgeous. I will order again from this seller 100 percent.'],
  ['Adam', 'Vintage Collector', 'Great seller. The item was carefully packed, exactly as described, and of high quality.'],
  ['Raenell', 'Etsy Buyer', 'Everything was as described and shipping was very fast. Thank you so much for everything.'],
  ['Whitney', 'Vintage Collector', 'I was delighted to discover this unique Swatch design. It arrived securely packed and I love it.'],
]

export const trust = [
  ['box-svgrepo-com_1.png?v=1744517482', 'Smooth Shipping', 'Has a history of shipping on time with tracking'],
  ['hand-stars-svgrepo-com_1.png?v=1744517482', 'Rave Reviews', 'Average review rating is 4.8 or higher'],
  ['verified-check-svgrepo-com.png?v=1744517482', 'Authenticity Guaranteed', 'Every product in our store is 100% genuine'],
  ['card-2-svgrepo-com_1.png?v=1744517482', 'Secure Checkout', 'Your Information is Protected with 256-Bit SSL Encryption'],
]
