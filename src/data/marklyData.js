import heroBagTerracotta from '../assets/images/hero-bag-terracotta.png';
import bagBlack from '../assets/images/bag-black.png';
import bagPink from '../assets/images/bag-pink.png';
import bagIndigo from '../assets/images/bag-indigo.png';
import gemstonesImg from '../assets/images/gemstones.jpg';
import iconBox from '../assets/images/icon-box.png';
import iconGift from '../assets/images/icon-gift.png';
import iconShopper from '../assets/images/icon-shopper.png';
import trend1Img from '../assets/images/trend-1.jpg';
import trend2Img from '../assets/images/trend-2.jpg';
import trend3Img from '../assets/images/trend-3.jpg';
import newsletterBg from '../assets/images/newsletter-bg.jpg';
import marklyLogo from '../assets/images/markly-logo.png';

export const ASSETS = {
  heroBagTerracotta,
  bagBlack,
  bagPink,
  bagIndigo,
  gemstonesImg,
  iconBox,
  iconGift,
  iconShopper,
  trend1Img,
  trend2Img,
  trend3Img,
  newsletterBg,
  marklyLogo,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#collections' },
  { label: 'Collections', href: '#adventure' },
  { label: 'Blog', href: '#trends' },
  { label: 'Contact', href: '#newsletter' },
];

export const CURATED_BAGS = [
  {
    id: 'celestial-indigo',
    name: 'Celestial Embroidered Crescent',
    collection: 'Midnight Atelier',
    price: 340,
    colorName: 'Midnight Indigo',
    colorHex: '#352f61',
    description:
      'Discover our collection of exquisite craftsmanship and thoughtful design. Hand-embroidered satin quilting meets architectural poise for day-to-evening elegance.',
    image: bagIndigo,
  },
  {
    id: 'solstice-terracotta',
    name: 'Solstice Quilted Shoulder Bag',
    collection: 'Signature Heritage',
    price: 310,
    colorName: 'Terracotta Rust',
    colorHex: '#8d3c23',
    description:
      'Sculpted with radiating wave-quilted panels and a seamless curved handle, crafted from richly lustrous satin-weave textiles with recycled lining.',
    image: heroBagTerracotta,
  },
  {
    id: 'obsidian-noir',
    name: 'Obsidian Wave Crescent',
    collection: 'Minimalist Core',
    price: 295,
    colorName: 'Obsidian Black',
    colorHex: '#18181b',
    description:
      'A timeless monochrome statement featuring tonal wave stitching, durable water-repellent finish, and balanced internal organization.',
    image: bagBlack,
  },
  {
    id: 'rose-studded',
    name: 'Blush Studded Crescent',
    collection: 'Occasion Edit',
    price: 325,
    colorName: 'Rose Quartz',
    colorHex: '#d89da3',
    description:
      'Elevated with subtle metallic micro-studs along its sculpted handle and soft blush twill craftsmanship made for effortless celebrations.',
    image: bagPink,
  },
];

export const WHY_CHOOSE_SLIDES = [
  [
    {
      id: 'craftsmanship',
      title: 'Quality Craftsmanship',
      description:
        'Each Markly piece is hand-finished in small batches with reinforced stitching, precision piping, and hardware engineered to endure years of daily carry.',
      image: iconBox,
    },
    {
      id: 'versatility',
      title: 'Versatility',
      description:
        'Thoughtfully proportioned interiors and convertible silhouettes transition effortlessly from morning commutes to candlelit evening gatherings.',
      image: iconGift,
    },
    {
      id: 'sustainable',
      title: 'Sustainable',
      description:
        'We partner exclusively with certified low-impact dye houses and recycled woven linings so timeless style never comes at the planet’s expense.',
      image: iconShopper,
    },
  ],
  [
    {
      id: 'packaging',
      title: 'Eco Packaging',
      description:
        'Delivered in 100% plastic-free, FSC-certified keepsake boxes with organic cotton dust bags designed for lifelong protection.',
      image: iconBox,
    },
    {
      id: 'gifting',
      title: 'Signature Gifting',
      description:
        'Complimentary ribbon wrapping and personalized archival note cards make every Markly unboxing an unforgettable tactile ritual.',
      image: iconGift,
    },
    {
      id: 'warranty',
      title: 'Lifetime Care',
      description:
        'Every bag is backed by our Atelier Care Promise—complimentary seam checks, hardware polishing, and repair guidance.',
      image: iconShopper,
    },
  ],
];

export const TREND_ARTICLES = [
  {
    id: 'styling-your-markly',
    title: 'Styling Your Markly Bag',
    excerpt:
      'From tailored wool coats to relaxed linen silhouettes, learn how sculptural crescent proportions elevate minimal everyday dressing.',
    readTime: '4 min read',
    date: 'Autumn / Winter Edit',
    category: 'Style Guide',
    image: trend1Img,
    body: [
      'A sculpted crescent silhouette naturally draws the eye to the waist and hip, creating clean vertical balance against oversized outerwear or fluid tailoring.',
      'Pair the Obsidian Wave Crescent with monochrome slate tailoring for gallery mornings, or let the Terracotta Rust edition serve as a warm focal point over neutral camel knitwear.',
      'Keep accessories understated: let the radiating wave quilting catch natural daylight as texture rather than competing with heavy metallic hardware.',
    ],
  },
  {
    id: 'must-have-season',
    title: 'Must-Have Bags for the Season',
    excerpt:
      'Tactile wave quilting and luminous matte-satin weaves are defining this season’s return to quiet, expressive craftsmanship.',
    readTime: '5 min read',
    date: 'Design Journal',
    category: 'Craftsmanship',
    image: trend2Img,
    body: [
      'This season moves away from fleeting micro-trends toward richly textured surfaces that invite touch. Our signature radiating wave flap requires over 140 precision stitch passes per bag.',
      'By layering recycled padded interlining beneath tightly woven satin-twill, each ridge retains crisp sculptural volume even after years of movement.',
      'Deep mineral tones—terracotta clay, midnight indigo, and obsidian—anchor wardrobes across shifting weather with effortless restraint.',
    ],
  },
  {
    id: 'travel-essentials',
    title: 'Travel Essentials for the Season',
    excerpt:
      'How to pack thoughtfully with compact, durable silhouettes that carry your daily ritual from airport lounges to city walks.',
    readTime: '3 min read',
    date: 'Curated Living',
    category: 'Travel',
    image: trend3Img,
    body: [
      'Lighter travel begins with choosing pieces that hold their structure inside a carry-on yet expand gracefully when worn on the shoulder.',
      'Our contoured crescent base resists creasing, while the internal zippered vault keeps passports, keys, and lip balm neatly separated without adding bulk.',
      'Pair a compact crescent shoulder bag with a soft cashmere wrap for seamless transitions between flights, museum afternoons, and dinner reservations.',
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#home' },
      { label: 'Blogs', href: '#trends' },
      { label: 'Sustainability', href: '#sustainability' },
      {
        label: 'Careers',
        href: '#careers',
        modal: {
          eyebrow: 'Join Our Atelier',
          title: 'Careers at Markly',
          body: [
            'We are a small team of textile researchers, pattern makers, and digital storytellers building timeless carry goods with minimal environmental impact.',
            'Current openings include Textile Sourcing Specialist (Milan / Remote), Senior Pattern Maker, and Retail Experience Lead. Write to studio@marklybags.com with your portfolio.',
          ],
        },
      },
      { label: 'Contact', href: '#newsletter' },
    ],
  },
  {
    heading: 'Products',
    links: [
      { label: 'New Arrivals', href: '#collections' },
      { label: 'Best Sellers', href: '#collections' },
      { label: 'Curated Sets', href: '#collections' },
      {
        label: 'Gift Cards',
        href: '#gift-cards',
        modal: {
          eyebrow: 'Signature Gifting',
          title: 'Markly Digital & Keepsake Gift Cards',
          body: [
            'Share effortless versatility with a Markly Gift Card—available in digital delivery or embossed keepsake card boxed with organic cotton ribbon.',
            'Gift balances never expire and apply across all seasonal crescent editions and limited drops.',
          ],
        },
      },
      { label: 'Materials', href: '#adventure' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Orders', href: '#orders', action: 'cart' },
      {
        label: 'Shipping Info',
        href: '#shipping',
        modal: {
          eyebrow: 'Worldwide Delivery',
          title: 'Shipping Information',
          body: [
            'All orders dispatch within 24–48 business hours in 100% plastic-free, FSC-certified keepsake packaging.',
            'Complimentary express carbon-neutral shipping is included on orders over $250 across North America, Europe, and Asia-Pacific.',
          ],
        },
      },
      {
        label: 'Returns',
        href: '#returns',
        modal: {
          eyebrow: 'Atelier Promise',
          title: '30-Day Returns & Exchanges',
          body: [
            'If your Markly piece is not quite right, return or exchange it unworn within 30 days of delivery in its original dust bag and box.',
            'Prepaid return labels are provided for seamless exchanges across colors and silhouettes.',
          ],
        },
      },
      {
        label: 'F.A.Q.',
        href: '#faq',
        modal: {
          eyebrow: 'Common Questions',
          title: 'Frequently Asked Questions',
          body: [
            'Are Markly bags water-resistant? Yes—our tightly woven satin-twill exteriors are finished with a PFC-free water-repellent shield.',
            'What fits inside the Crescent? Easily holds any flagship phone, compact wallet, keys, sunglasses, and daily essentials.',
          ],
        },
      },
      {
        label: 'Care Guide',
        href: '#care-guide',
        modal: {
          eyebrow: 'Longevity',
          title: 'Bag Care & Storage',
          body: [
            'Spot-clean gently using a damp soft microfiber cloth and mild pH-neutral soap. Avoid machine washing or direct heat drying.',
            'Between wears, store your bag upright inside its organic cotton dust bag stuffed lightly with acid-free tissue to preserve its crescent curve.',
          ],
        },
      },
    ],
  },
  {
    heading: 'Legal',
    links: [
      {
        label: 'Privacy Policy',
        href: '#privacy',
        modal: {
          eyebrow: 'Legal',
          title: 'Privacy Policy',
          body: [
            'Markly Bags respects your privacy and collects only the details required to fulfill orders and deliver requested studio updates.',
            'We never sell personal data to third parties. You can update or delete your preferences anytime at privacy@marklybags.com.',
          ],
        },
      },
      {
        label: 'Terms of Service',
        href: '#terms',
        modal: {
          eyebrow: 'Legal',
          title: 'Terms of Service',
          body: [
            'By browsing or purchasing from Markly Bags, you agree to our transparent terms covering product craftsmanship, pricing, and regional consumer protections.',
            'All designs, quilted motifs, and brand marks remain the exclusive intellectual property of Markly Bags.',
          ],
        },
      },
      {
        label: 'Cookie Policy',
        href: '#cookies',
        modal: {
          eyebrow: 'Legal',
          title: 'Cookie Policy',
          body: [
            'Essential cookies preserve your shopping bag items and smooth navigation preferences without invasive cross-site ad tracking.',
          ],
        },
      },
      {
        label: 'Sitemap',
        href: '#sitemap',
        isSitemap: true,
      },
    ],
  },
];

