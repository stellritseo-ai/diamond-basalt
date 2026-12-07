export interface NavItem {
  label: string
  to: string
  children?: NavItem[]
}

export interface ProductVariant {
  title: string
  image: string
  specs: string[]
}

export interface ProductProject {
  id: number
  slug: string
  title: string
  heading: string
  subheading: string
  featuredImage: string
  categories: string[]
  columns: 1 | 2 | 3
  rows?: ProductVariant[][]
  variants: ProductVariant[]
  showCta: boolean
}

export interface GalleryImage {
  id: number
  src: string
  alt: string
}

export const SITE_INFO = {
  name: 'Diamond Basalt Rebar',
  tagline: 'THE NEW ALTERNATIVE TO STEEL AND FIBERGLASS FOR REINFORCING CONCRETE',
  logo: '/uploads/2014/11/Diamond-Rebar-logo-300x230.png',
  phone: '615-568-3154',
  phoneFormatted: '+1-615-568-3154',
  email: 'eliocustompools@live.com',
  contactPerson: 'Jonathan Rodriguez',
  city: 'Nashville, TN',
  address: '98 Vaden Drive, Nashville, TN 37211',
  hours: '8Am - 6:30Pm M-F, 9Am - 2Pm S-S',
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'HOME', to: '/' },
  { label: 'Basalt Rebar', to: '/basalt-rebar' },
  { label: 'Basalt Product List', to: '/basalt-product-list' },
  { label: 'FAQs', to: '/faqs' },
  {
    label: 'Technical Info',
    to: '/technical-info',
    children: [
      { label: 'Basalt Applications', to: '/basalt-applications' },
      { label: 'Basalt Rebar ACI Codes', to: '/basalt-rebar-aci-codes' },
      { label: 'More info', to: '/more-info' },
    ],
  },
  { label: 'My Account', to: '/my-account' },
  { label: 'Contact', to: '/contact' },
  { label: 'Client list', to: '/client-list' },
]

export const PRODUCT_PROJECTS: ProductProject[] = [
  {
    id: 290,
    slug: 'chopped-fiber',
    title: 'Chopped Fiber',
    heading: 'Chopped Fiber',
    subheading: 'available by the bag, kg or lb',
    featuredImage: '/uploads/2016/06/BCF-9-13-A-Basalt-Chopped-Fiber.jpg',
    categories: ['Basalt Products', 'Chopped Fiber'],
    columns: 2,
    showCta: true,
    variants: [
      {
        title: 'Basalt Chopped Fiber (12 mm)',
        image: '/uploads/2016/06/BCF-12-16-2-Basalt-Chopped-Fiber.jpg',
        specs: [
          'BCF-12-16-2',
          'length 12mm',
          'diameter 16 microns.',
          'Sizing applied for Portland cement applications.',
          'Packed in 25 kg. bags - 55 lbs',
        ],
      },
      {
        title: 'Basalt Chopped Fiber (25 mm)',
        image: '/uploads/2016/06/BCF-25-17-2-Basalt-Chopped-Fiber.jpg',
        specs: [
          'BCF-25-17-2',
          'length 25 mm',
          'diameter 17 microns.',
          'Sizing applied for Portland cement applications.',
          'Packed in 25 kg. bags - 55 lbs',
        ],
      },
      {
        title: 'Basalt Chopped Fiber (36 mm)',
        image: '/uploads/2016/06/BCF-36-17-2-Basalt-Chopped-Fiber.jpg',
        specs: [
          'BCF-36-17-2',
          'length 36mm',
          'diameter 17 microns.',
          'Sizing applied for Portland cement applications.',
          'Packed in 25 kg. bags - 55 lbs',
        ],
      },
      {
        title: 'Basalt Chopped Fiber (50 mm)',
        image: '/uploads/2016/06/BCF-50-17-2-Basalt-Chopped-Fiber.jpg',
        specs: [
          'BCF-50-17-2',
          'length 50 mm',
          'diameter 17 microns.',
          'Sizing applied for Portland cement applications.',
          'Packed in 25 kg. bags - 55 lbs',
        ],
      },
    ],
  },
  {
    id: 288,
    slug: 'basalt-rope',
    title: 'Basalt Rope',
    heading: 'Basalt 3-Ply Rope',
    subheading: 'available by the bobbin',
    featuredImage: '/uploads/2016/06/Basalt-Rope.jpg',
    categories: ['Basalt 3-Ply Rope', 'Basalt Products'],
    columns: 1,
    showCta: true,
    variants: [
      {
        title: 'Basalt 3 Ply Rope',
        image: '/uploads/2016/06/Basalt-Rope.jpg',
        specs: [
          'BCR-3P, 200-16',
          'Made from 3 plies of 6400 tex 16 micron roving, total tex 19,200',
          'Packed on 7 kg bobbins.',
        ],
      },
    ],
  },
  {
    id: 286,
    slug: 'basalt-rebar',
    title: 'Basalt Rebar',
    heading: 'Basalt Rebar',
    subheading: 'available by the roll, foot or meter',
    featuredImage: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack.jpg',
    categories: ['Basalt Products', 'Basalt Rebar'],
    columns: 2,
    showCta: true,
    rows: [
      [
        {
          title: 'Basalt Rebar (4mm)',
          image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg',
          specs: ['BRB-4', '4mm thick', 'Packed in 100 meter coils'],
        },
        {
          title: 'Basalt Rebar (6mm)',
          image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg',
          specs: ['BRB-6', '6 mm thick', 'Packed in 100 meter coils'],
        },
      ],
      [
        {
          title: 'Basalt Rebar (8mm)',
          image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg',
          specs: ['BRB-8', '8 mm thick', 'Packed in 100 meter coils'],
        },
        {
          title: 'Basalt Rebar (10 mm)',
          image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg',
          specs: ['BRB-10', '10 mm thick', 'Packed in 100 meter coils'],
        },
        {
          title: 'Basalt Rebar (12 mm)',
          image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg',
          specs: ['BRB-12', '12 mm thick', 'Packed in 100 meter coils'],
        },
      ],
    ],
    variants: [],
  },
  {
    id: 284,
    slug: 'basalt-meshes',
    title: 'Basalt Meshes',
    heading: 'Basalt Meshes',
    subheading: 'available by the roll, square meter and square yard',
    featuredImage: '/uploads/2016/06/Mesh-5-100-Basalt-Mesh.jpg',
    categories: ['Basalt Meshes', 'Basalt Products'],
    columns: 2,
    showCta: true,
    variants: [
      {
        title: 'Basalt Mesh / Resin Coated (5 mm)',
        image: '/uploads/2016/06/Mesh-5-100-Basalt-Mesh.jpg',
        specs: [
          'Mesh-5-100',
          'Window size 5mm x 5mm.',
          'Resin Coated.',
          'Width 100 cm (39.4 inches)',
          'Roll length 50 meters.',
          'Roll Total Area 50 sq. meters',
        ],
      },
      {
        title: 'Basalt Mesh (5 mm)',
        image: '/uploads/2016/06/Mesh-5-100-U-Basalt-Mesh2.jpg',
        specs: [
          'Mesh-5-100-U',
          'Window size 5mm x 5mm.',
          'No Resin Coating.',
          'Width 100 cm (39.4 inches)',
          'Roll length 50 meters.',
          'Roll Total Area 50 sq. meters',
        ],
      },
      {
        title: 'Basalt Mesh / Resin Coated (10 mm)',
        image: '/uploads/2016/06/Mesh-10-100-Basalt-Mesh2.jpg',
        specs: [
          'Mesh-10-100',
          'Window size 10 mm x 10 mm.',
          'Resin Coated.',
          'Width 100 cm (39.4 inches)',
          'Roll length 50 meters.',
          'Roll Total Area 50 sq. meters',
        ],
      },
      {
        title: 'Basalt Mesh (10 mm)',
        image: '/uploads/2016/06/Mesh-10-100-U-Basalt-Mesh2.jpg',
        specs: [
          'Mesh-10-100-U',
          'Window size 10 mm x 10 mm.',
          'No Resin Coating',
          'Width 100 cm (39.4 inches)',
          'Roll length 50 meters.',
          'Roll Total Area 50 sq. meters',
        ],
      },
      {
        title: 'Basalt Mesh / Resin Coated (25 mm)',
        image: '/uploads/2016/06/Mesh-25-100-Basalt-Mesh2.jpg',
        specs: [
          'Mesh-25-100',
          'Window size 25 mm x 25 mm.',
          'Resin Coated.',
          'Width 100 cm (39.4 inches)',
          'Roll length 50 meters.',
          'Roll Total Area 50 sq. meters',
        ],
      },
      {
        title: 'Basalt Mesh / Resin Coated (50 mm)',
        image: '/uploads/2016/06/Mesh-50-100-Basalt-Mesh2.jpg',
        specs: [
          'Mesh-50-100',
          'Window size 50 mm x 50 mm.',
          'Resin Coated',
          'Width 100 cm (39.4 inches)',
          'Roll length 50 meters.',
          'Roll Total Area 50 sq. meters',
        ],
      },
    ],
  },
  {
    id: 205,
    slug: 'basalt-needle-felt-mat',
    title: 'Basalt Needle Felt Mat',
    heading: 'Basalt Needle Felt Mat',
    subheading: 'available by the roll, square meter and square yard',
    featuredImage: '/uploads/2016/05/Screen-Shot-2016-05-27-at-11.51.26-AM.png',
    categories: ['Basalt Needle Felt Mat', 'Basalt Products'],
    columns: 2,
    showCta: true,
    variants: [
      {
        title: 'Basalt Needle Felt Mat 6mm',
        image: '/uploads/2016/05/Screen-Shot-2016-05-27-at-11.51.26-AM.png',
        specs: [
          'BNF-6-100-115',
          '6mm thick',
          '1 meter width (39.4")',
          'Weight 682 grams/sq. meter (20 oz. /sq. yard)',
          'Density 115 kg/cu. meter (7 lbs./cu. foot).',
          'Roll 30 meter',
        ],
      },
      {
        title: 'Basalt Needle Felt Mat 8mm',
        image: '/uploads/2016/05/Screen-Shot-2016-05-27-at-11.51.26-AM.png',
        specs: [
          'BNF-8-100-115',
          '8mm thick',
          '100 cm width (39.4")',
          'Weight 890 grams/sq. meter (26 oz. /sq. yard)',
          'Density 115 kg/cu. meter (7 lbs./cu. foot).',
          'Roll 20 meter',
        ],
      },
      {
        title: 'Basalt Needle Felt Mat 12mm',
        image: '/uploads/2016/05/Screen-Shot-2016-05-27-at-11.51.26-AM.png',
        specs: [
          'BNF-12-100-120',
          '12mm thick',
          '100 cm width (39.4")',
          'Weight 1425 grams/sq. meter (42 oz. /sq. yard)',
          'Density 120 kg/cu. meter (7.5 lbs./cu. foot).',
          'Roll 20 meter',
        ],
      },
      {
        title: 'Basalt Needle Felt Mat 25mm',
        image: '/uploads/2016/05/Screen-Shot-2016-05-27-at-11.51.26-AM.png',
        specs: [
          'BNF-25-100-135',
          '25mm thick',
          '100 cm width (39.4")',
          'Weight 3385 grams/sq. meter (99 oz. /sq. yard)',
          'Density 135 kg/cu. meter (9 lbs./cu. foot).',
          'Roll 10 meter',
        ],
      },
    ],
  },
  {
    id: 202,
    slug: 'basalt-rigid-board',
    title: 'Basalt Rigid Board',
    heading: 'Basalt Rigid Board',
    subheading: 'available by the sheet',
    featuredImage: '/uploads/2016/06/BB-9-Basalt-Rigid-Board.jpg',
    categories: ['Basalt Products', 'Basalt Rigid Board'],
    columns: 3,
    showCta: false,
    variants: [
      {
        title: 'Basalt Rigid Board 8mm',
        image: '/uploads/2016/06/BB-9-Basalt-Rigid-Board.jpg',
        specs: [
          'BB-8',
          'Thickness 8mm.',
          'Made from basalt needle felt infused with phenolic resin.',
          'Sheet size 1.2 meters x 0.6 meters (approximately 24" x 48")',
        ],
      },
      {
        title: 'Basalt Rigid Board 12mm',
        image: '/uploads/2016/06/BB-9-Basalt-Rigid-Board.jpg',
        specs: [
          'BB-12',
          'Thickness 12mm.',
          'Made from basalt needle felt infused with phenolic resin.',
          'Sheet size 1.2 meters x 0.6 meters (approximately 24" x 48")',
        ],
      },
      {
        title: 'Basalt Rigid Board 18mm',
        image: '/uploads/2016/06/BB-9-Basalt-Rigid-Board.jpg',
        specs: [
          'BB-18',
          'Thickness 18mm.',
          'Made from basalt needle felt infused with phenolic resin.',
          'Sheet size 1.2 meters x 0.6 meters (approximately 24" x 48")',
        ],
      },
    ],
  },
  {
    id: 184,
    slug: 'unidirectional-basalt-fabric',
    title: 'Basalt Uni-Directional Fabrics',
    heading: 'Basalt Uni-Directional Fabrics',
    subheading: 'available by the roll, square meter and square yard',
    featuredImage: '/uploads/2016/05/IMG_5918.jpg',
    categories: ['Basalt Products', 'Uni-Directional Fabric'],
    columns: 2,
    showCta: false,
    variants: [
      {
        title: 'Unidirectional Basalt Fabric',
        image: '/uploads/2016/05/IMG_5918.jpg',
        specs: [
          'UD-200-13-60',
          '200 grams/sq. meter (5.9 oz./sq. yard)',
          'width 60 cm. (23.6").',
          'Made with 13 micron roving.',
          'Roll length 100 meters',
        ],
      },
      {
        title: 'Unidirectional Basalt Fabric (10cm)',
        image: '/uploads/2016/05/IMG_5918.jpg',
        specs: [
          'UD-200-13-10',
          '200 grams/sq. meter (5.9 oz./sq. yard)',
          'width 10 cm. (23.6").',
          'Made with 13 micron roving.',
          'Roll length 100 meters',
        ],
      },
      {
        title: 'Black Unidirectional Fabric',
        image: '/uploads/2014/11/Basalt_columns.jpg',
        specs: [
          'UD-200-13-60-B',
          '200 grams/sq. meter (5.9 oz./sq. yard)',
          'width 50 cm. (19.7").',
          'Made with Black 13 micron roving.',
          'Roll length 50 meters',
        ],
      },
      {
        title: 'Unidirectional Basalt Fabric',
        image: '/uploads/2014/11/Basalt_columns.jpg',
        specs: [
          'UD-300-13-60',
          '300 grams/sq. meter (8.8 oz./sq. yard)',
          'width 60 cm. (23.6").',
          'Made with 13 micron roving.',
          'Roll length 100 meters',
        ],
      },
    ],
  },
]

export const MORE_INFO_GALLERY: GalleryImage[] = [
  { id: 222, src: '/uploads/2016/05/IMG_6186.png', alt: 'Basalt Rebar Gallery Image 1' },
  { id: 223, src: '/uploads/2016/05/IMG_6190.png', alt: 'Basalt Rebar Gallery Image 2' },
  { id: 224, src: '/uploads/2016/05/IMG_6191.jpg', alt: 'Basalt Rebar Gallery Image 3' },
  { id: 225, src: '/uploads/2016/05/IMG_6192.jpg', alt: 'Basalt Rebar Gallery Image 4' },
  { id: 226, src: '/uploads/2016/05/IMG_6193.jpg', alt: 'Basalt Rebar Gallery Image 5' },
  { id: 228, src: '/uploads/2016/05/IMG_6194.jpg', alt: 'Basalt Rebar Gallery Image 6' },
  { id: 229, src: '/uploads/2016/05/IMG_6195.jpg', alt: 'Basalt Rebar Gallery Image 7' },
  { id: 230, src: '/uploads/2016/05/IMG_6196.jpg', alt: 'Basalt Rebar Gallery Image 8' },
  { id: 231, src: '/uploads/2016/05/IMG_6197.jpg', alt: 'Basalt Rebar Gallery Image 9' },
  { id: 232, src: '/uploads/2016/05/IMG_6198.jpg', alt: 'Basalt Rebar Gallery Image 10' },
  { id: 233, src: '/uploads/2016/05/IMG_6199.jpg', alt: 'Basalt Rebar Gallery Image 11' },
  { id: 206, src: '/uploads/2016/05/Screen-Shot-2016-05-27-at-11.51.26-AM.png', alt: 'Basalt Needle Felt Mat' },
  { id: 203, src: '/uploads/2016/05/Board1-300x225.jpg', alt: 'Basalt Rigid Board' },
  { id: 200, src: '/uploads/2016/05/IMG_5918.jpg', alt: 'Basalt Uni-Directional Fabric' },
  { id: 199, src: '/uploads/2016/05/woven.B151C1F3844C40C38B64299FCC335723.jpg', alt: 'Woven Basalt Fabric' },
  { id: 180, src: '/uploads/2014/11/cropped-Diamond-Rebar-logo-e1416353092327.png', alt: 'Diamond Basalt Rebar Logo' },
  { id: 99, src: '/uploads/2014/11/rebar-rolls.jpg', alt: 'Basalt Rebar Rolls' },
  { id: 98, src: '/uploads/2014/11/Rebar-installation-runway.jpg', alt: 'Rebar Installation Runway' },
  { id: 97, src: '/uploads/2014/11/rebar-during-pouring.jpg', alt: 'Rebar During Pouring' },
  { id: 96, src: '/uploads/2014/11/Finished-rebar-installation-runway.jpg', alt: 'Finished Rebar Installation Runway' },
  { id: 95, src: '/uploads/2014/11/Coils-stacked.jpg', alt: 'Coils Stacked' },
  { id: 94, src: '/uploads/2014/11/Coils-closeup.jpg', alt: 'Coils Closeup' },
  { id: 92, src: '/uploads/2014/11/bundles-lying-down.jpg', alt: 'Bundles Lying Down' },
  { id: 93, src: '/uploads/2014/11/bundles-standing.jpg', alt: 'Bundles Standing' },
  { id: 59, src: '/uploads/2014/11/Basalt_columns.jpg', alt: 'Basalt Columns' },
  { id: 46, src: '/uploads/2014/11/Screen-Shot-2014-11-06-at-5.30.26-PM.png', alt: 'Basalt Properties Chart' },
  { id: 45, src: '/uploads/2014/11/Screen-Shot-2014-11-06-at-5.08.56-PM.png', alt: 'Basalt Comparison Data' },
  { id: 43, src: '/uploads/2014/11/Screen-Shot-2014-11-06-at-5.05.19-PM.png', alt: 'Basalt Rebar Close-Up' },
]

export const SEARCHABLE_PAGES = [
  {
    title: 'Home — Diamond Basalt Rebar',
    path: '/',
    excerpt: 'Basalt Rebar – The Ultimate Structural Component. Overview, Chopped Fiber, Basalt Uni-Directional Fabrics, Basalt Rebar, BasaFlex ASTM D7957 testing.',
  },
  {
    title: 'Basalt Rebar',
    path: '/basalt-rebar',
    excerpt: 'Basalt rebar was specifically developed for harsh environments such as sea walls and road bridges. Made from volcanic rock called basalt.',
  },
  {
    title: 'Basalt Product List',
    path: '/basalt-product-list',
    excerpt: 'Complete catalog of Diamond Basalt products: Chopped Fiber, Basalt Rope, Basalt Rebar, Basalt Meshes, Basalt Needle Felt Mat, Basalt Rigid Board, Basalt Uni-Directional Fabrics.',
  },
  {
    title: 'Basalt FAQs',
    path: '/faqs',
    excerpt: 'Frequently asked questions about Basalt, Basalt Geo-Mesh, ACI codes, Basalt Chopped Fiber, and Basalt Woven Fabric.',
  },
  {
    title: 'Technical Info',
    path: '/technical-info',
    excerpt: 'ACI 440.6-08 installation guidelines, 3/4" coverage, pervious concrete reinforcement, and weight comparison vs steel rebar.',
  },
  {
    title: 'Basalt Applications',
    path: '/basalt-applications',
    excerpt: 'Textile applications for fire protection, High Temperature Insulation (HTI), and reinforcement in composite materials.',
  },
  {
    title: 'Basalt Rebar ACI Codes',
    path: '/basalt-rebar-aci-codes',
    excerpt: 'ACI 440.1R-06, ACI 440.6-08, ACI 440.5-08, ACI 440R-07, ASTM D7205, ISO 9001, design manuals, and committees.',
  },
  {
    title: 'More info',
    path: '/more-info',
    excerpt: 'In-depth comparison of steel, fiberglass, and basalt rebar, manufacturing process, advantages, studies, ACI codes, design characteristics, and photo gallery.',
  },
  {
    title: 'Request a Quote',
    path: '/request-quote',
    excerpt: 'Configure basalt rebar, chopped fiber, geo-mesh, and fabric quantities for factory-direct pricing, ASTM D7957 submittals, and Americas freight estimates.',
  },
  {
    title: 'Contact',
    path: '/contact',
    excerpt: 'Headquarters at 98 Vaden Drive Nashville, TN 37211. Frequent distribution locations: Puerto Rico, Costa Rica. Contact Jonathan Rodriguez at +1-615-568-3154.',
  },
  {
    title: 'Client list',
    path: '/client-list',
    excerpt: 'South American Distributors and Nashville, TN Home Base distribution map.',
  },
  {
    title: 'My Account',
    path: '/my-account',
    excerpt: 'Customer account login and registration for Diamond Basalt Rebar.',
  },
  ...PRODUCT_PROJECTS.map((p) => ({
    title: p.title,
    path: `/project/${p.slug}`,
    excerpt: `${p.heading} — ${p.subheading}. Categories: ${p.categories.join(', ')}.`,
  })),
]
