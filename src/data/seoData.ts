import { PRODUCT_PROJECTS, SITE_INFO, type ProductProject } from './siteData'

export const SITE_URL = 'https://diamondbasalt.com'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg`

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_URL}${normalized}`
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  }
}

export function buildWebPageSchema(opts: {
  name: string
  description: string
  path: string
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'ItemPage'
  image?: string
}) {
  const url = toAbsoluteUrl(opts.path)
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: toAbsoluteUrl(opts.image) } } : {}),
  }
}

export function buildTechArticleSchema(opts: {
  headline: string
  description: string
  path: string
  keywords: string[]
  image?: string
}) {
  const url = toAbsoluteUrl(opts.path)
  return {
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    image: toAbsoluteUrl(opts.image ?? DEFAULT_OG_IMAGE),
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
    keywords: opts.keywords.join(', '),
    proficiencyLevel: 'Expert',
  }
}

export interface ProductSeoEntry {
  title: string
  description: string
  keywords: string[]
  summary: string
  material: string
  properties: { name: string; value: string }[]
}

export const PRODUCT_SEO_MAP: Record<string, ProductSeoEntry> = {
  'basalt-rebar': {
    title: 'Basalt Rebar Coils (4mm–12mm BFRP) | ASTM D7957 Non-Corrosive Rebar | Diamond Basalt',
    description:
      'Buy factory-direct Basalt Rebar (BRB-4, BRB-6, BRB-8, BRB-10, BRB-12) in 100m coils. 2.5x stronger than Grade 60 steel, 4x lighter, 100% rust-proof BFRP alternative to steel & fiberglass rebar.',
    keywords: [
      'buy basalt rebar coils',
      'BFRP rebar 4mm 6mm 8mm 10mm 12mm',
      'BRB-4 BRB-6 BRB-8 BRB-10 BRB-12',
      'non-corrosive concrete rebar',
      'ASTM D7957 basalt rebar',
      'steel rebar alternative',
      'fiberglass GFRP rebar alternative',
      'swimming pool shotcrete basalt rebar',
      'marine seawall basalt rebar',
    ],
    summary:
      'Continuous-filament volcanic Basalt Fiber Reinforced Polymer (BFRP) reinforcing bar supplied in 100-meter coils (4mm, 6mm, 8mm, 10mm, and 12mm diameters) and custom lengths. Engineered for seawalls, bridge decks, swimming pools, pervious concrete, and corrosive environments.',
    material: 'Volcanic Basalt Fiber Reinforced Polymer (BFRP)',
    properties: [
      { name: 'Diameters Available', value: '4mm, 6mm, 8mm, 10mm, 12mm' },
      { name: 'Packaging', value: '100-meter coils (available by roll, foot, or meter)' },
      { name: 'Tensile Strength vs Steel', value: '2.5x stronger than Grade 60 steel rebar' },
      { name: 'Weight vs Steel', value: 'Nearly 4x lighter than steel rebar' },
      { name: 'Corrosion Resistance', value: '100% rust-proof, non-conductive, non-magnetic' },
      { name: 'Standards Compliance', value: 'ASTM D7957, CSA S807, FDOT 932-3, ACI 440.6-08' },
    ],
  },
  'chopped-fiber': {
    title: 'Basalt Chopped Fiber for Concrete (12mm–50mm) | Alkali-Resistant Fiber | Diamond Basalt',
    description:
      'Concrete-grade Basalt Chopped Fiber (BCF-12, BCF-25, BCF-36, BCF-50) in 25kg/55lb bags with Portland cement sizing. Outperforms fiberglass & steel fibers in tensile strength and alkali resistance.',
    keywords: [
      'basalt chopped fiber for concrete',
      'BCF-12-16-2 BCF-25-17-2 BCF-36-17-2 BCF-50-17-2',
      'Portland cement basalt fiber',
      'alkali resistant concrete fiber',
      'crack control concrete reinforcement fiber',
      'basalt micro fiber vs polypropylene fiberglass',
      'buy chopped basalt fiber 25kg bag',
    ],
    summary:
      'Continuous-filament basalt strands precision-chopped to 12mm, 25mm, 36mm, and 50mm lengths (16–17 microns) with Portland cement compatible sizing. Ideal for concrete slabs, shotcrete, precast castings, brake friction linings, and fire-rated gypsum board.',
    material: '100% Continuous-Filament Volcanic Basalt Fiber (16–17 microns)',
    properties: [
      { name: 'Cut Lengths', value: '12mm, 25mm, 36mm, 50mm' },
      { name: 'Filament Diameter', value: '16–17 microns (non-respirable, non-carcinogenic)' },
      { name: 'Surface Sizing', value: 'Portland cement compatible sizing for optimal wetout' },
      { name: 'Packaging', value: '25 kg (55 lb) bags — available by bag, kg, or lb' },
      { name: 'Specific Tenacity', value: '3x steel fiber tenacity; alkali & acid resistant' },
    ],
  },
  'basalt-meshes': {
    title: 'Basalt Geo-Mesh & Concrete Reinforcement Mesh (5mm–50mm Grid) | Diamond Basalt',
    description:
      'Resin-coated and uncoated Basalt Geo-Mesh (5mm, 10mm, 25mm, 50mm grid; 100cm x 50m rolls). 2.7x lighter than steel mesh, increases asphalt pavement life up to 47%.',
    keywords: [
      'basalt geo-mesh',
      'basalt concrete mesh',
      'asphalt pavement reinforcement mesh',
      'Mesh-5-100 Mesh-10-100 Mesh-25-100 Mesh-50-100',
      'non-corrosive concrete reinforcement grid',
      'stucco plaster basalt mesh',
      'soil embankment stabilization basalt grid',
    ],
    summary:
      'Alkali-resistant, high-temperature Basalt Geo-Mesh engineered for asphalt overlay reinforcement, concrete slabs, stucco/render reinforcement, and soil embankment stabilization. Available in 5mm, 10mm, 25mm, and 50mm aperture grids in 50m² rolls.',
    material: 'Continuous-Filament Volcanic Basalt Grid (Resin-Coated & Uncoated)',
    properties: [
      { name: 'Grid Window Sizes', value: '5x5mm, 10x10mm, 25x25mm, 50x50mm' },
      { name: 'Roll Dimensions', value: '100cm (39.4") width × 50m length (50 sq. meters/roll)' },
      { name: 'Weight Advantage', value: '2.7x lighter than metallic wire mesh' },
      { name: 'Asphalt Performance', value: 'Withstands molten asphalt; up to 47% longer pavement life' },
    ],
  },
  'unidirectional-basalt-fabric': {
    title: 'Unidirectional Basalt Fabric (200–300 GSM, 13 Micron) | Structural FRP | Diamond Basalt',
    description:
      'Structural Unidirectional Basalt Fabrics (UD-200-13-60, UD-200-13-10, UD-200-13-60-B, UD-300-13-60) woven from 13-micron basalt roving for FRP strengthening, seismic retrofits & fire barriers.',
    keywords: [
      'unidirectional basalt fabric',
      'basalt fiber FRP wrap',
      'UD-200-13-60 UD-300-13-60',
      'seismic column wrapping basalt fabric',
      'fireproof basalt textile',
      'composite reinforcement basalt cloth',
      '13 micron basalt roving fabric',
    ],
    summary:
      'High-modulus unidirectional basalt composite fabrics (200 gsm and 300 gsm) crafted with 13-micron basalt roving in standard and black finishes. Engineered for concrete column seismic strengthening, marine hulls, composite laminates, and non-combustible fire barriers.',
    material: '13-Micron Continuous-Filament Basalt Roving',
    properties: [
      { name: 'Areal Weights', value: '200 g/m² (5.9 oz/yd²) and 300 g/m² (8.8 oz/yd²)' },
      { name: 'Filament Diameter', value: '13-micron basalt roving' },
      { name: 'Widths & Roll Lengths', value: '10cm, 50cm, 60cm widths × 50m–100m rolls' },
      { name: 'Operating Temperature', value: 'Maintains integrity up to 982°C (1,800°F)' },
    ],
  },
  'basalt-needle-felt-mat': {
    title: 'Basalt Needle Felt Insulation Mat (6mm–25mm, 982°C Rated) | Diamond Basalt',
    description:
      'High-temperature Basalt Needle Felt Insulation Mats (BNF-6, BNF-8, BNF-12, BNF-25) rated −260°C to +982°C. Non-toxic, non-carcinogenic thermal & acoustic insulation rolls.',
    keywords: [
      'basalt needle felt mat',
      'high temperature basalt insulation',
      'BNF-6-100-115 BNF-8-100-115 BNF-12-100-120 BNF-25-100-135',
      '1800F fireproof insulation mat',
      'non-carcinogenic mineral insulation',
      'automotive exhaust thermal acoustic basalt felt',
      'industrial furnace pipe basalt blanket',
    ],
    summary:
      '100% mineral Basalt Needle Felt thermal and acoustic insulation blankets in 6mm, 8mm, 12mm, and 25mm thicknesses (100cm width). Chemically inert, non-combustible, and free of hazardous binders for aerospace, automotive exhaust, HVAC, and industrial kiln insulation.',
    material: '100% Mineral Needled Basalt Fiber Felt',
    properties: [
      { name: 'Thicknesses', value: '6mm, 8mm, 12mm, 25mm' },
      { name: 'Density Range', value: '115–135 kg/m³ (7–9 lbs/cu. ft.)' },
      { name: 'Thermal Range', value: '−260°C to +982°C (1,800°F); 1,450°C melt point' },
      { name: 'Health & Safety', value: 'Non-carcinogenic, non-toxic, >6 micron filaments' },
    ],
  },
  'basalt-rigid-board': {
    title: 'Basalt Rigid Insulation Board (8mm, 12mm, 18mm Sheets) | Fire-Rated | Diamond Basalt',
    description:
      'Phenolic-infused Basalt Rigid Boards (BB-8, BB-12, BB-18) in 1.2m × 0.6m (~24" × 48") sheets for structural firestops, passive fire protection, and high-temperature thermal barriers.',
    keywords: [
      'basalt rigid board',
      'BB-8 BB-12 BB-18',
      'fire rated basalt insulation panel',
      'phenolic resin basalt board',
      'high temperature structural thermal barrier',
      'passive fire protection board',
    ],
    summary:
      'Rigid high-temperature insulation sheets (8mm, 12mm, and 18mm thick, 1.2m × 0.6m) fabricated from basalt needle felt infused with phenolic resin. Built for firestop walls, mechanical enclosures, and high-heat industrial shielding.',
    material: 'Phenolic-Infused Volcanic Basalt Needle Felt',
    properties: [
      { name: 'Thicknesses', value: '8mm (BB-8), 12mm (BB-12), 18mm (BB-18)' },
      { name: 'Sheet Dimensions', value: '1.2m × 0.6m (approx. 24" × 48")' },
      { name: 'Supply Unit', value: 'Available by the sheet' },
    ],
  },
  'basalt-rope': {
    title: 'Basalt 3-Ply Twisted Rope (BCR-3P, 19,200 Tex) | High-Temp Gasket | Diamond Basalt',
    description:
      'Heavy-duty 3-Ply Basalt Rope (BCR-3P, 200-16; 19,200 total tex on 7kg bobbins) made from 16-micron continuous basalt roving for furnace door seals, high-heat gaskets & industrial wrapping.',
    keywords: [
      'basalt 3-ply rope',
      'BCR-3P 200-16',
      'high temperature basalt gasket rope',
      'fireproof furnace door seal rope',
      'volcanic basalt braided twisted rope',
      'asbestos-free high temperature rope',
    ],
    summary:
      'Industrial 3-ply twisted basalt rope (19,200 total tex from 3 plies of 6400 tex 16-micron roving, wound on 7kg bobbins). Safe, asbestos-free, high-temperature sealing and thermal containment up to 982°C.',
    material: '3-Ply 16-Micron Continuous Basalt Roving (19,200 Tex)',
    properties: [
      { name: 'SKU / Code', value: 'BCR-3P, 200-16' },
      { name: 'Construction', value: '3 plies of 6400 tex 16-micron roving (19,200 total tex)' },
      { name: 'Packaging', value: '7 kg bobbins — available by the bobbin' },
      { name: 'Thermal Rating', value: 'Continuous service up to 982°C (1,800°F)' },
    ],
  },
}

export function buildProductSchema(project: ProductProject) {
  const seo = PRODUCT_SEO_MAP[project.slug]
  const allVariants = project.rows ? project.rows.flat() : project.variants
  const skus = allVariants
    .map((v) => v.specs[0])
    .filter(Boolean)
    .join(', ')
  const productUrl = toAbsoluteUrl(`/project/${project.slug}`)

  return {
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: project.heading,
    alternateName: project.title,
    url: productUrl,
    image: [
      toAbsoluteUrl(project.featuredImage),
      ...Array.from(new Set(allVariants.map((v) => toAbsoluteUrl(v.image)))).filter(
        (img) => img !== toAbsoluteUrl(project.featuredImage),
      ),
    ],
    description: seo?.summary ?? `${project.heading} — ${project.subheading}.`,
    sku: skus || project.slug.toUpperCase(),
    mpn: allVariants[0]?.specs[0] || project.slug.toUpperCase(),
    category: project.categories.join(' > '),
    material: seo?.material ?? 'Volcanic Basalt Fiber',
    brand: {
      '@type': 'Brand',
      name: SITE_INFO.name,
    },
    manufacturer: {
      '@id': `${SITE_URL}/#organization`,
    },
    additionalProperty: (seo?.properties ?? []).map((prop) => ({
      '@type': 'PropertyValue',
      name: prop.name,
      value: prop.value,
    })),
    offers: {
      '@type': 'Offer',
      url: toAbsoluteUrl('/request-quote'),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['United States', 'Puerto Rico', 'Costa Rica', 'South America'],
      description: `Factory-direct quote pricing (${project.subheading}). Contact ${SITE_INFO.phoneFormatted}.`,
    },
  }
}

export function buildProductCatalogSchema() {
  return {
    '@type': 'ItemList',
    '@id': `${SITE_URL}/basalt-product-list#catalog`,
    name: 'Diamond Basalt Rebar & Composite Product Catalog',
    description:
      'Seven factory-direct volcanic basalt structural and thermal product lines supplied across the United States, Puerto Rico, Costa Rica, and South America.',
    numberOfItems: PRODUCT_PROJECTS.length,
    itemListElement: PRODUCT_PROJECTS.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.heading,
      url: toAbsoluteUrl(`/project/${project.slug}`),
      image: toAbsoluteUrl(project.featuredImage),
      description: PRODUCT_SEO_MAP[project.slug]?.summary ?? `${project.heading} — ${project.subheading}`,
    })),
  }
}

export function buildHomeVideoSchema() {
  return {
    '@type': 'VideoObject',
    '@id': `${SITE_URL}/#overview-video`,
    name: 'Diamond Basalt Rebar — Structural Concrete Reinforcement Overview',
    description:
      'Overview of volcanic Basalt Fiber Reinforced Polymer (BFRP) rebar: 2.5x stronger than Grade 60 steel, 4x lighter, 100% rust-proof, and ASTM D7957 / ACI 440 compliant.',
    thumbnailUrl: 'https://i.ytimg.com/vi/aPThdkyhbJA/hqdefault.jpg',
    uploadDate: '2016-06-01T00:00:00Z',
    contentUrl: 'https://www.youtube.com/watch?v=aPThdkyhbJA',
    embedUrl: 'https://www.youtube.com/embed/aPThdkyhbJA',
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export const FAQ_SCHEMA_ITEMS = [
  {
    question: 'What is Basalt?',
    answer:
      'Basalt is a common extrusive volcanic rock—solidified volcanic lava found worldwide. Safe, inert, and abundant, basalt rock is renowned for its thermal properties, strength, and durability. Diamond Basalt offers basalt fibers in a 100% mineral, continuous-filament form.',
  },
  {
    question: 'What makes Basalt special?',
    answer:
      'Basalt delivers a continuous thermal range of −260°C to +982°C (1,800°F) with a 1,450°C melt point, making it ideal for fire protection and insulation. Basalt fibers are 100% natural, inert, non-carcinogenic, and non-toxic (greater than 6 microns in diameter so they are not an inhalant hazard). They surpass mineral and glass fibers in acid, alkali, moisture, UV, and nuclear radiation resistance while delivering tenacity exceeding steel fibers.',
  },
  {
    question: 'What is Basalt Geo-Mesh?',
    answer:
      'Basalt Geo-Mesh is an ecologically safe, alkali-resistant, corrosion-proof reinforcement grid for asphalt pavement, concrete, and soil stabilization. It withstands molten asphalt temperatures, will not damage tires if exposed, is 2.7 times lighter than metallic mesh for easier handling and lower transport costs, and increases asphalt road and highway surface life by up to 47%.',
  },
  {
    question: 'Does Basalt Rebar meet ACI codes?',
    answer:
      'Yes. Basalt FRP rebar is designed under ACI 440.1R-06, constructed under ACI 440.6-08, specified under ACI 440.5-08, and tested according to ASTM D7205 and ASTM D7957. Independent ASTM testing verifies that Basalt FRP rebar meets and exceeds the performance requirements of ACI 440.6-08.',
  },
  {
    question: 'What is Basalt Chopped Fiber used for?',
    answer:
      'Basalt chopped fiber is continuous-filament basalt cut to 12mm–50mm lengths and coated with Portland cement-compatible sizing for optimal wetout. With three times the specific tenacity of steel fiber, alkali and acid resistance, and zero health hazard, it strengthens concrete pours and precast castings, composite resins (automotive panels, boat hulls), brake friction linings, high-temperature insulation mats, passive fire protection, and fire-rated gypsum board.',
  },
  {
    question: 'What is Basalt Woven Fabric?',
    answer:
      'Basalt woven and unidirectional fabrics are non-combustible, fire-resistant textiles woven from continuous-filament basalt yarns that maintain structural integrity up to 982°C (1,800°F) and resist electromagnetic radiation. They are used in BS 476 fire curtains, burn-through wall laminates, industrial emission filtration bag-houses, roof fire protection, fireproof clothing, composite reinforcement, and electromagnetic shields.',
  },
]

export function buildFaqSchema(opts?: { name?: string; description?: string }) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/faqs#faqpage`,
    url: `${SITE_URL}/faqs`,
    name: opts?.name ?? 'Basalt Rebar FAQs — Diamond Basalt Rebar',
    description:
      opts?.description ??
      'Frequently asked engineering questions on volcanic basalt rebar (BFRP), ACI 440 codes, Geo-Mesh, chopped fiber, and fireproof basalt woven fabrics.',
    inLanguage: 'en-US',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: FAQ_SCHEMA_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
