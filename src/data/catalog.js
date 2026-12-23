import plywoodImg from '../assets/materials/plywood.jpg';
import wpcImg from '../assets/materials/wpc.jpg';
import mdfImg from '../assets/materials/mdf-hdhmr.jpg';
import veneersImg from '../assets/materials/veneers.jpg';
import laminatesImg from '../assets/materials/laminates.jpg';
import corianImg from '../assets/materials/corian.jpg';
import charcoalImg from '../assets/materials/charcoal.jpg';
import acrylicImg from '../assets/materials/acrylic-laminates.jpg';
import asaImg from '../assets/materials/asa-sheets.jpg';
import soffitImg from '../assets/materials/soffit-panels.jpg';
import acpHplImg from '../assets/materials/acp-hpl.jpg';
import decorativeImg from '../assets/materials/decorative-panels.jpg';
import galleryBannerImg from '../assets/materials/gallery-banner.jpg';

import alstoneLogo from '../assets/brands/alstone-alt.webp';
import bombayDecoreLogo from '../assets/brands/bombaydecore.png';
import elementDecoreLogo from '../assets/brands/elementdecore.png';
import euroPratikLogo from '../assets/brands/europratik.png';
import gloirioLogo from '../assets/brands/gloirio.png';
import greenIndustriesLogo from '../assets/brands/greenindustries.png';
import handcraftedLogo from '../assets/brands/handcrafted.png';
import mannInfraLogo from '../assets/brands/manninfra.png';
import treelamLogo from '../assets/brands/treelam.svg';
import centuryPlyLogo from '../assets/brands/centuryply.png';
import merinoLogo from '../assets/brands/merino.png';
import dupontLogo from '../assets/brands/dupont.svg';
import actionTesaLogo from '../assets/brands/actiontesa.png';
import lamiqLogo from '../assets/brands/lamiq.svg';

export const GALLERY_BANNER = galleryBannerImg;

export const BUSINESS_INFO = Object.freeze({
  brandName: 'ARCHITECTS WORLD',
  tagline: 'All types of Interior, Exterior & Home Decoration material supplier',
  address: '6A, Sneh Nagar, Sapna Sangeeta Road, Near Agrasen Square, Indore, 452001',
  mapLandmark: '6-A Sneh Nagar, ILVA School Road, Near Indian Petrol Pump, Agrasen Square, Indore 452001',
  plusCode: 'PV3C+J4 Indore, Madhya Pradesh',
  coordinates: Object.freeze({ lat: 22.7040067, lng: 75.8702642 }),
  phone: '+91 9685073331',
  whatsappNumber: '919685073331',
  whatsappHref: 'https://wa.me/919685073331',
  instagramUrl: 'https://www.instagram.com/architectsworld.india/',
  phoneHref: 'tel:+919685073331',
  email: 'contact@architectsworld.in',
  emailHref: 'mailto:contact@architectsworld.in',
  gstin: '23PFHPK6058B1ZD',
  serviceReach:
    'Supplying elite decorative interior and exterior products with customized solutions for architects, designers, builders, and homeowners Across India.',
});

export const MATERIAL_CATEGORIES = [
  {
    id: 'plywood',
    code: 'AW-01',
    name: 'Plywood',
    shortName: 'Plywood',
    zone: 'Structural Core',
    description:
      'Borer and termite-proof commercial, MR, and BWR grade structural plywood.',
    specs: ['BWR / MR / Commercial', 'Termite & Borer Proof', 'Calibrated Core'],
    finishType: 'wood-grain',
    image: plywoodImg,
    accent: '#C89D5C',
  },
  {
    id: 'wpc',
    code: 'AW-02',
    name: 'WPC (Wood Polymer Composite)',
    shortName: 'WPC Boards & Profiles',
    zone: 'Exterior & Wet Zones',
    description:
      'Weather-proof exterior and interior durability boards and profiles.',
    specs: ['100% Waterproof', 'UV & Weather Resistant', 'Zero Warping'],
    finishType: 'teak-slats',
    image: wpcImg,
    accent: '#D98A4E',
  },
  {
    id: 'mdf-hdhmr',
    code: 'AW-03',
    name: 'MDF / HDHMR Plain & Fluted Panels',
    shortName: 'MDF / HDHMR Fluted',
    zone: 'Architectural Cladding',
    description:
      'High-density moisture-resistant panels for architectural wall cladding.',
    specs: ['High-Density Core', 'Moisture Resistant', 'CNC & Fluted Ready'],
    finishType: 'fluted-sage',
    image: mdfImg,
    accent: '#9AB8A2',
  },
  {
    id: 'veneers',
    code: 'AW-04',
    name: 'Veneers',
    shortName: 'Luxury Veneers',
    zone: 'Signature Interiors',
    description:
      'Exquisite natural, hybrid, recon, and designer timber veneers for luxury living.',
    specs: ['Natural & Recon', 'Hybrid Book-Matched', 'Exotic Timber Grains'],
    finishType: 'walnut-burl',
    image: veneersImg,
    accent: '#D8A46F',
  },
  {
    id: 'laminates',
    code: 'AW-05',
    name: 'Laminates',
    shortName: 'HPL Laminates',
    zone: 'Surface Finishes',
    description:
      'High-pressure decorative laminates in diverse textures, colors, and matte/gloss finishes.',
    specs: ['1mm & 0.8mm Sheets', 'Suede / Matte / Gloss', 'Scratch & Heat Guard'],
    finishType: 'terrazzo-slate',
    image: laminatesImg,
    accent: '#E0B97F',
  },
  {
    id: 'corian',
    code: 'AW-06',
    name: 'Corian',
    shortName: 'Corian Solid Surface',
    zone: 'Counters & Vanities',
    description:
      'Premium solid surface acrylic mineral sheets for seamless counters and vanity tops.',
    specs: ['Seamless Jointing', 'Thermoformable', 'Non-Porous Mineral'],
    finishType: 'marble-vein',
    image: corianImg,
    accent: '#EAE4DA',
  },
  {
    id: 'charcoal',
    code: 'AW-07',
    name: 'Charcoal Sheets & Louvers',
    shortName: 'Charcoal Louvers',
    zone: 'Feature Walls & Facades',
    description:
      'Modern lightweight interior and exterior charcoal fluted panels and louvers.',
    specs: ['Ultra-Lightweight', 'Deep Charcoal Flutes', 'Rapid Dry-Cladding'],
    finishType: 'charcoal-louvers',
    image: charcoalImg,
    accent: '#9AA5B4',
  },
  {
    id: 'acrylic-laminates',
    code: 'AW-08',
    name: 'Acrylic Laminates (Plain & Fluted)',
    shortName: 'Acrylic Laminates',
    zone: 'Modular Kitchens & Wardrobes',
    description:
      'Ultra-gloss and anti-fingerprint acrylic laminate sheets.',
    specs: ['Mirror High-Gloss', 'Anti-Fingerprint Matte', 'Plain & Fluted Profiles'],
    finishType: 'acrylic-mirror',
    image: acrylicImg,
    accent: '#8EC5D6',
  },
  {
    id: 'asa-sheets',
    code: 'AW-09',
    name: 'ASA Sheets (Plain & Fluted)',
    shortName: 'ASA Exterior Sheets',
    zone: 'Weather-Shield Facades',
    description:
      'Premium architectural ASA sheets for exterior weather protection.',
    specs: ['Colorfast UV Shield', 'All-Weather Durability', 'Plain & Fluted'],
    finishType: 'asa-ribbed',
    image: asaImg,
    accent: '#D96B43',
  },
  {
    id: 'soffit-panels',
    code: 'AW-10',
    name: 'Soffit Panels',
    shortName: 'Soffit Panels',
    zone: 'Ceilings & Overhangs',
    description:
      'Architectural ceiling soffit panels for exterior overhangs and rooflines.',
    specs: ['Ventilated Interlock', 'Roofline & Porch Grade', 'Timber & Metallic Tones'],
    finishType: 'soffit-slats',
    image: soffitImg,
    accent: '#CFA068',
  },
  {
    id: 'acp-hpl',
    code: 'AW-11',
    name: 'ACP / HPL',
    shortName: 'ACP / HPL Cladding',
    zone: 'Commercial Facades',
    description:
      'Aluminium Composite Panels and High-Pressure Laminates for robust facades.',
    specs: ['Fire-Retardant Core', 'Exterior Facade Grade', 'Metallic & Stone Series'],
    finishType: 'brushed-metal',
    image: acpHplImg,
    accent: '#B8C2CC',
  },
  {
    id: 'decorative-panels',
    code: 'AW-12',
    name: 'Decorative Wall & Ceiling Panels',
    shortName: 'Decorative Wall Panels',
    zone: 'Bespoke Luxury Spaces',
    description:
      'Stunning decorative panels for luxury interiors.',
    specs: ['3D Sculptural Relief', 'Acoustic & Ambient', 'Statement Ceilings'],
    finishType: 'sculpted-gold',
    image: decorativeImg,
    accent: '#E2B86B',
  },
];

export const PARTNER_BRANDS = [
  {
    name: 'Alstone Industries Pvt Ltd',
    shortLabel: 'Alstone',
    specialty: 'Metal composite panels & cladding',
    badge: 'Facade & Cladding',
    logo: alstoneLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Bombay Decore',
    shortLabel: 'Bombay Decore',
    specialty: 'Decorative interior wall panels',
    badge: 'Wall Surfaces',
    logo: bombayDecoreLogo,
    logoMode: 'lockup',
  },
  {
    name: 'Element Decore',
    shortLabel: 'Element Decore',
    specialty: 'Architectural design elements & fluted profiles',
    badge: 'Fluted Profiles',
    logo: elementDecoreLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Euro Pratik',
    shortLabel: 'Euro Pratik',
    specialty: 'High-end decorative laminates, acrylics & louvers',
    badge: 'Laminates & Louvers',
    logo: euroPratikLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Glo Pvt Ltd & Glorio Pvt Ltd',
    shortLabel: 'Glo & Glorio',
    specialty: 'Illuminated architectural surfaces & high-gloss panels',
    badge: 'Illuminated & Gloss',
    logo: gloirioLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Green Industries',
    shortLabel: 'Green Industries',
    specialty: 'Eco-friendly sustainable wood & panel manufacturing',
    badge: 'Sustainable Timber',
    logo: greenIndustriesLogo,
    logoMode: 'lockup',
  },
  {
    name: 'Handcrafted Panels',
    shortLabel: 'Handcrafted Panels',
    specialty: 'Artisanal hand-carved designer wall panels',
    badge: 'Artisanal Craft',
    logo: handcraftedLogo,
    logoMode: 'lockup',
  },
  {
    name: 'Mann Infra Pvt Ltd',
    shortLabel: 'Mann Infra',
    specialty: 'Robust building material supplies',
    badge: 'Structural Supply',
    logo: mannInfraLogo,
    logoMode: 'lockup',
  },
  {
    name: 'Treelam',
    shortLabel: 'Treelam',
    specialty: 'Premium decorative laminates & designer wood surfaces',
    badge: 'Designer Surfaces',
    logo: treelamLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Century Ply',
    shortLabel: 'Century Ply',
    specialty: 'Borer-proof structural plywood, veneers & decorative laminates',
    badge: 'Plywood & Surfaces',
    logo: centuryPlyLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Merino Laminates',
    shortLabel: 'Merino Laminates',
    specialty: 'High-pressure decorative laminates & compact boards',
    badge: 'HPL & Surfaces',
    logo: merinoLogo,
    logoMode: 'lockup',
  },
  {
    name: 'DuPont',
    shortLabel: 'DuPont',
    specialty: 'Corian solid surface sheets & seamless architectural applications',
    badge: 'Solid Surfaces',
    logo: dupontLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Action TESA',
    shortLabel: 'Action TESA',
    specialty: 'High-density HDHMR, MDF panels, particle boards & flooring',
    badge: 'HDHMR & MDF',
    logo: actionTesaLogo,
    logoMode: 'wordmark',
  },
  {
    name: 'Lamiq',
    shortLabel: 'Lamiq',
    specialty: 'Architectural louvers, sculpted wall panels & matte surfaces',
    badge: 'Louvers & Panels',
    logo: lamiqLogo,
    logoMode: 'wordmark',
  },
];

export const DESIGN_PILLARS = [
  {
    step: '01',
    title: 'Curated Material Library',
    detail:
      'Core interior and exterior product lines curated under one architectural destination.',
  },
  {
    step: '02',
    title: 'Customized Project Solutions',
    detail:
      'Tailored panel sizing, finish matching, and specification guidance for architects, interior designers, builders, and homeowners.',
  },
  {
    step: '03',
    title: 'Premier Brand Ecosystem',
    detail:
      'Strong partnerships with leading Indian & international surface manufacturers ensuring authentic grades and warranties.',
  },
  {
    step: '04',
    title: 'Pan-India Dispatch & Support',
    detail:
      'Reliable GST-compliant billing and coordinated material logistics supplying residential and commercial sites across India.',
  },
];

export const GALLERY_SPACES = [
  {
    id: 'living-room',
    label: 'Living Room',
    tagline: 'Airy, Stylish, Timeless',
    cover: veneersImg,
    materialsUsed: ['Veneers', 'Decorative Wall & Ceiling Panels', 'Charcoal Sheets & Louvers'],
    description:
      'Book-matched timber veneers, sculpted 3D plaster/metallic wall reliefs, and charcoal fluted TV units tailored for refined living lounges.',
    photos: [
      {
        src: veneersImg,
        title: 'Book-Matched Walnut Veneer Feature Wall',
        material: 'Veneers • Natural & Recon Series',
      },
      {
        src: decorativeImg,
        title: 'Sculpted Champagne-Bronze Relief Wall',
        material: 'Decorative Wall & Ceiling Panels',
      },
      {
        src: charcoalImg,
        title: 'Matte Charcoal Fluted Media Console',
        material: 'Charcoal Sheets & Louvers',
      },
    ],
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    tagline: 'Serenity in Every Slat',
    cover: mdfImg,
    materialsUsed: ['MDF / HDHMR Plain & Fluted Panels', 'Plywood', 'Veneers'],
    description:
      'Moisture-resistant fluted HDHMR headboards, calibrated structural wardrobe joinery, and warm natural wood grains for tranquil retreats.',
    photos: [
      {
        src: mdfImg,
        title: 'Sage-Taupe Fluted HDHMR Headboard Cladding',
        material: 'MDF / HDHMR Plain & Fluted Panels',
      },
      {
        src: plywoodImg,
        title: 'Floor-to-Ceiling Calibrated Joinery Wardrobe',
        material: 'Plywood • BWR / MR Grade',
      },
      {
        src: veneersImg,
        title: 'Warm Timber Veneer Accent Panelling',
        material: 'Veneers • Designer Series',
      },
    ],
  },
  {
    id: 'kitchen-dining',
    label: 'Kitchen & Dining',
    tagline: 'Style Meets Comfort',
    cover: acrylicImg,
    materialsUsed: ['Acrylic Laminates (Plain & Fluted)', 'Laminates', 'Corian'],
    description:
      'Anti-fingerprint matte and ultra-gloss acrylic shutters paired with scratch-resistant HPL laminates and seamless Corian islands.',
    photos: [
      {
        src: acrylicImg,
        title: 'Ultra-Gloss & Fluted Acrylic Modular Kitchen',
        material: 'Acrylic Laminates (Plain & Fluted)',
      },
      {
        src: laminatesImg,
        title: 'Matte Taupe & Stone Texture Laminates',
        material: 'Laminates • High-Pressure Decorative',
      },
      {
        src: corianImg,
        title: 'Seamless Mineral Solid Surface Countertops',
        material: 'Corian • Acrylic Solid Surface',
      },
    ],
  },
  {
    id: 'outdoors',
    label: 'Outdoors',
    tagline: 'Crafted for Open Spaces',
    cover: wpcImg,
    materialsUsed: ['WPC (Wood Polymer Composite)', 'ASA Sheets (Plain & Fluted)', 'ACP / HPL'],
    description:
      'All-weather teak WPC profiles, colorfast UV-shielded ASA exterior boards, and fire-retardant ACP / HPL facade assemblies.',
    photos: [
      {
        src: wpcImg,
        title: 'Teak WPC Fluted Villa Terrace Cladding',
        material: 'WPC (Wood Polymer Composite)',
      },
      {
        src: asaImg,
        title: 'UV-Protected ASA Exterior Facade Panels',
        material: 'ASA Sheets (Plain & Fluted)',
      },
      {
        src: acpHplImg,
        title: 'Brushed Titanium ACP & Wood HPL Facade',
        material: 'ACP / HPL • Exterior Grade',
      },
    ],
  },
  {
    id: 'bathroom',
    label: 'Bathroom',
    tagline: 'Refined Moisture Resistance',
    cover: corianImg,
    materialsUsed: ['Corian', 'WPC (Wood Polymer Composite)', 'Acrylic Laminates'],
    description:
      'Non-porous thermoformed Corian vanity basins and 100% waterproof WPC substrate cabinetry built for humid wet zones.',
    photos: [
      {
        src: corianImg,
        title: 'Seamless Marble-Veined Corian Vanity',
        material: 'Corian • Non-Porous Solid Surface',
      },
      {
        src: laminatesImg,
        title: 'Moisture-Resistant Stone Laminate Storage',
        material: 'Laminates • Matte & Stone',
      },
      {
        src: wpcImg,
        title: '100% Waterproof WPC Wet-Zone Panelling',
        material: 'WPC Boards & Profiles',
      },
    ],
  },
  {
    id: 'balcony-soffits',
    label: 'Balcony & Soffits',
    tagline: 'Architectural Overhangs',
    cover: soffitImg,
    materialsUsed: ['Soffit Panels', 'WPC (Wood Polymer Composite)', 'ASA Sheets (Plain & Fluted)'],
    description:
      'Interlocking ventilated ceiling soffit panels and exterior louver cladding engineered for balconies, porches, and rooflines.',
    photos: [
      {
        src: soffitImg,
        title: 'Linear Cantilevered Porch Ceiling Soffit',
        material: 'Soffit Panels • Interlocking System',
      },
      {
        src: wpcImg,
        title: 'Outdoor Balcony WPC Louver Screen',
        material: 'WPC (Wood Polymer Composite)',
      },
      {
        src: asaImg,
        title: 'Weather-Shield Fluted ASA Balcony Cladding',
        material: 'ASA Sheets (Plain & Fluted)',
      },
    ],
  },
  {
    id: 'commercial',
    label: 'Hospitality & Lounges',
    tagline: 'Ambience in Every Angle',
    cover: charcoalImg,
    materialsUsed: ['Charcoal Sheets & Louvers', 'ACP / HPL', 'Decorative Wall & Ceiling Panels'],
    description:
      'Statement architectural walls, acoustic relief ceilings, and rapid dry-cladding charcoal louvers for restaurants, offices, and showrooms.',
    photos: [
      {
        src: charcoalImg,
        title: 'Cove-Lit Charcoal Fluted Feature Wall',
        material: 'Charcoal Sheets & Louvers',
      },
      {
        src: acpHplImg,
        title: 'Commercial Titanium ACP & HPL Exterior',
        material: 'ACP / HPL Cladding',
      },
      {
        src: decorativeImg,
        title: 'Sculptural Champagne Relief Lounge Ceiling & Wall',
        material: 'Decorative Wall & Ceiling Panels',
      },
    ],
  },
];
