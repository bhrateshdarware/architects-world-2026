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
import e3GroupLogo from '../assets/brands/e3group.png';
import mysticPanelsLogo from '../assets/brands/mysticpanels.svg';
import voxLogo from '../assets/brands/vox.svg';
import pareLogo from '../assets/brands/pare.png';
import lebenLogo from '../assets/brands/leben.png';
import cisconLogo from '../assets/brands/ciscon.png';
import theTreeCompanyLogo from '../assets/brands/thetreecompany.png';
import asiaticLogo from '../assets/brands/asiatic.png';
import galaLogo from '../assets/brands/gala.png';
import centuryLaminatesLogo from '../assets/brands/centurylaminates.svg';
import archidplyLogo from '../assets/brands/archidply.png';
import blackCobraLogo from '../assets/brands/blackcobra.png';
import advanceLogo from '../assets/brands/advance.png';
import royalTouchLogo from '../assets/brands/royaltouche.png';
import stylamLogo from '../assets/brands/stylam.png';
import welmicaLogo from '../assets/brands/welmica.png';
import vivaAcpLogo from '../assets/brands/viva.png';
import aludecorLogo from '../assets/brands/aludecor.svg';
import alstrongLogo from '../assets/brands/alstrong.png';
import himacsLogo from '../assets/brands/himacs.png';
import hanexLogo from '../assets/brands/hanex.svg';
import durlaxLogo from '../assets/brands/durlax.png';
import duraseinLogo from '../assets/brands/durasein.webp';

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

export const BRAND_GROUPS = [
  {
    id: 'panels-ceilings',
    title: 'Interior Panels, Ceilings & Decorative Surfaces',
    brands: [
      {
        name: 'E3 Group',
        shortLabel: 'E3 Group',
        specialty: 'Interior wall panels, ACP, louvers & decorative surfaces',
        logo: e3GroupLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'VOX',
        shortLabel: 'VOX',
        specialty: 'Architectural ceiling soffits, wall panels & modular systems',
        logo: voxLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'PARÉ',
        shortLabel: 'PARÉ',
        specialty: 'Next-generation architectural wall panels & ceiling systems',
        logo: pareLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'LEBEN',
        shortLabel: 'LEBEN',
        specialty: 'Calcium polymer composite panels, louvers & architectural ceilings',
        logo: lebenLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Mystic Panels and Planks',
        shortLabel: 'Mystic Panels & Planks',
        specialty: 'Designer charcoal panels, fluted planks & liquid metal sheets',
        logo: mysticPanelsLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Euro Pratik',
        shortLabel: 'Euro Pratik',
        specialty: 'High-end decorative laminates, acrylics & louvers',
        logo: euroPratikLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Ciscon Decor',
        shortLabel: 'Ciscon Decor',
        specialty: 'UV marble sheets, acrylic laminates & interior louvers',
        logo: cisconLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'The Tree Company',
        shortLabel: 'The Tree Company',
        specialty: 'Architectural surface panels, acrylics & bespoke interior cladding',
        logo: theTreeCompanyLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Lamiq',
        shortLabel: 'Lamiq',
        specialty: 'Architectural louvers, sculpted wall panels & matte surfaces',
        logo: lamiqLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Element Decore',
        shortLabel: 'Element Decore',
        specialty: 'Architectural design elements & fluted profiles',
        logo: elementDecoreLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Bombay Decore',
        shortLabel: 'Bombay Decore',
        specialty: 'Decorative interior wall panels',
        logo: bombayDecoreLogo,
        logoMode: 'lockup',
      },
      {
        name: 'Glo Pvt Ltd & Glorio Pvt Ltd',
        shortLabel: 'Glo & Glorio',
        specialty: 'Illuminated architectural surfaces & high-gloss panels',
        logo: gloirioLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Asiatic Surface',
        shortLabel: 'Asiatic Surface',
        specialty: 'Decorative interior panels & surface finishes',
        logo: asiaticLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Gala Decor',
        shortLabel: 'Gala Decor',
        specialty: 'Decorative interior wall panels & decorative surfaces',
        logo: galaLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Handcrafted Panels',
        shortLabel: 'Handcrafted Panels',
        specialty: 'Artisanal hand-carved designer wall panels',
        logo: handcraftedLogo,
        logoMode: 'lockup',
      },
    ],
  },
  {
    id: 'plywood-veneer-laminates',
    title: 'Plywood, Veneers & Decorative Laminates',
    brands: [
      {
        name: 'CenturyPly',
        shortLabel: 'CenturyPly',
        specialty: 'Borer-proof structural plywood, veneers & architectural wood',
        logo: centuryPlyLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'CenturyLaminates',
        shortLabel: 'CenturyLaminates',
        specialty: 'Designer high-pressure laminates & specialty interior finishes',
        logo: centuryLaminatesLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Merino Laminates',
        shortLabel: 'Merino Laminates',
        specialty: 'High-pressure decorative laminates & compact boards',
        logo: merinoLogo,
        logoMode: 'lockup',
      },
      {
        name: 'Archidply',
        shortLabel: 'Archidply',
        specialty: 'Structural plywood, natural veneers & decorative laminates',
        logo: archidplyLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Action TESA',
        shortLabel: 'Action TESA',
        specialty: 'High-density HDHMR, MDF panels, particle boards & flooring',
        logo: actionTesaLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Advance Decorative Laminates',
        shortLabel: 'Advance Laminates',
        specialty: 'Decorative laminates, PVC laminates & interior cladding',
        logo: advanceLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Royal Touch',
        shortLabel: 'Royal Touch',
        specialty: 'Luxury decorative laminates & architectural surface textures',
        logo: royalTouchLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'STYLAM',
        shortLabel: 'STYLAM',
        specialty: 'High-pressure decorative laminates, acrylics & exterior HPL',
        logo: stylamLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Treelam',
        shortLabel: 'Treelam',
        specialty: 'Premium decorative laminates & designer wood surfaces',
        logo: treelamLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Black Cobra',
        shortLabel: 'Black Cobra',
        specialty: 'Structural plywood, mica laminates & WPC boards',
        logo: blackCobraLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Welmica',
        shortLabel: 'Welmica',
        specialty: 'Decorative laminates & interior surfacing sheets',
        logo: welmicaLogo,
        logoMode: 'lockup',
      },
      {
        name: 'Green Industries',
        shortLabel: 'Green Industries',
        specialty: 'Eco-friendly sustainable wood & panel manufacturing',
        logo: greenIndustriesLogo,
        logoMode: 'lockup',
      },
      {
        name: 'Mann Infra Pvt Ltd',
        shortLabel: 'Mann Infra',
        specialty: 'Robust building material supplies',
        logo: mannInfraLogo,
        logoMode: 'lockup',
      },
    ],
  },
  {
    id: 'acp-cladding',
    title: 'ACP – Aluminium Composite Panels',
    brands: [
      {
        name: 'Alstone Industries Pvt Ltd',
        shortLabel: 'Alstone',
        specialty: 'Metal composite panels & facade cladding',
        logo: alstoneLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'VIVA ACP',
        shortLabel: 'VIVA ACP',
        specialty: 'Aluminium composite panels & exterior architectural cladding',
        logo: vivaAcpLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Aludecor',
        shortLabel: 'Aludecor',
        specialty: 'Fire-retardant ACP sheets & metallic facade systems',
        logo: aludecorLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Alstrong',
        shortLabel: 'Alstrong',
        specialty: 'Aluminium composite panels & precision cladding',
        logo: alstrongLogo,
        logoMode: 'wordmark',
      },
    ],
  },
  {
    id: 'solid-surface',
    title: 'Acrylic & Solid Surface',
    brands: [
      {
        name: 'DuPont Corian',
        shortLabel: 'DuPont Corian',
        specialty: 'Corian solid surface sheets & seamless architectural applications',
        logo: dupontLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'LG HI-MACS',
        shortLabel: 'LG HI-MACS',
        specialty: 'Natural acrylic solid stone surfaces for seamless counters & facades',
        logo: himacsLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'HANEX',
        shortLabel: 'HANEX',
        specialty: '100% acrylic solid surfaces by Hyundai L&C',
        logo: hanexLogo,
        logoMode: 'wordmark',
      },
      {
        name: 'Durlax Top Surface',
        shortLabel: 'Durlax Top Surface',
        specialty: 'Acrylic solid surfaces & luxury seamless vanity tops',
        logo: durlaxLogo,
        logoMode: 'lockup',
      },
      {
        name: 'DURASEIN',
        shortLabel: 'DURASEIN',
        specialty: 'High-performance architectural acrylic solid surfaces',
        logo: duraseinLogo,
        logoMode: 'wordmark',
      },
    ],
  },
];

export const PARTNER_BRANDS = BRAND_GROUPS.flatMap((group) =>
  group.brands.map((brand) => ({ ...brand, category: group.title }))
);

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

export const CATALOGUE_FILTER_GROUPS = [
  'All',
  'Plywood & Boards',
  'Veneers & Laminates',
  'Wall Panels & Louvers',
  'Acrylic & Corian',
  'WPC & Ceilings',
  'Exterior Facades',
];

export const CATALOGUE_ITEMS = [
  {
    id: 'cat-01',
    code: 'AW-CAT-01',
    title: 'BWR & Marine Grade Structural Plywood',
    category: 'Plywood & Boards',
    materialType: 'Plywood',
    edition: '2026 Master Edition',
    pages: '48 Pages • Specs & Thickness Chart',
    summary: 'Borer- and termite-proof IS:710 marine, BWR, and MR commercial structural plywood grades.',
    highlights: ['IS:710 Marine', 'Calibrated Core', '6mm – 25mm'],
    image: plywoodImg,
  },
  {
    id: 'cat-02',
    code: 'AW-CAT-02',
    title: 'Calibrated Blockboard & Flush Door Cores',
    category: 'Plywood & Boards',
    materialType: 'Blockboard & Doors',
    edition: '2026 Joinery Series',
    pages: '36 Pages • Door & Shutter Specs',
    summary: 'Warp-free pine-core blockboards and heavy-duty flush door shutters engineered for tall cabinetry.',
    highlights: ['Pine Core', 'High Screw Holding', '30mm – 35mm'],
    image: plywoodImg,
  },
  {
    id: 'cat-03',
    code: 'AW-CAT-03',
    title: 'Natural & Smoked Architectural Timber Veneers',
    category: 'Veneers & Laminates',
    materialType: 'Natural Veneers',
    edition: 'Signature Crown Cut',
    pages: '84 Pages • Book-Match Swatches',
    summary: 'Hand-selected Burma teak, American walnut, smoked oak, and exotic burl veneers for luxury rooms.',
    highlights: ['4mm Gurjan Base', 'Book-Matched Sets', 'Quarter & Crown Cut'],
    image: veneersImg,
  },
  {
    id: 'cat-04',
    code: 'AW-CAT-04',
    title: 'Reconstituted & Dyed Straight-Grain Veneers',
    category: 'Veneers & Laminates',
    materialType: 'Recon Veneers',
    edition: 'Uniform Architectural Line',
    pages: '60 Pages • Shade Index',
    summary: 'Color-consistent engineered timber veneers ideal for expansive hotel corridors and modern wardrobes.',
    highlights: ['Zero Knot Uniformity', 'Custom Stains', '8×4 & 10×4 ft'],
    image: veneersImg,
  },
  {
    id: 'cat-05',
    code: 'AW-CAT-05',
    title: 'High-Pressure Matte, Suede & Texture Laminates',
    category: 'Veneers & Laminates',
    materialType: 'HPL Laminates (1mm)',
    edition: 'Volume IV Collection',
    pages: '112 Pages • 240+ Swatches',
    summary: 'Anti-scratch matte, stone-slate, linen fabric, and warm neutral 1mm decorative HPL sheets.',
    highlights: ['1.0mm Structural', 'Zero-Glare Matte', 'Abrasion Resistant'],
    image: laminatesImg,
  },
  {
    id: 'cat-06',
    code: 'AW-CAT-06',
    title: 'Synchronized Woodgrain & Brushed Metallic HPL',
    category: 'Veneers & Laminates',
    materialType: 'Designer Laminates',
    edition: 'Tactile Metallurgy Series',
    pages: '72 Pages • Finishes & Foils',
    summary: 'Deep-embossed EIR oak grains alongside anodized champagne brass, bronze, and brushed steel foils.',
    highlights: ['EIR Wood Feel', 'Metallic Foils', 'Edge-Band Matched'],
    image: laminatesImg,
  },
  {
    id: 'cat-07',
    code: 'AW-CAT-07',
    title: 'Designer Wardrobe & Flush Door Skin Laminates',
    category: 'Veneers & Laminates',
    materialType: 'Door & Wardrobe Skins',
    edition: 'Seamless Vertical Edition',
    pages: '64 Pages • Grooved & Plain',
    summary: 'Full-height minimalist architectural door skins and subtle fluted wardrobe inlay laminate designs.',
    highlights: ['Scratch Shield', '7×3 & 8×4 Sizes', 'CNC Grooving Ready'],
    image: mdfImg,
  },
  {
    id: 'cat-08',
    code: 'AW-CAT-08',
    title: 'Charcoal Fluted Louvers & Geometric Wall Slats',
    category: 'Wall Panels & Louvers',
    materialType: 'Charcoal Sheets & Louvers',
    edition: 'Architectural Profile Vol. III',
    pages: '96 Pages • 140+ Profiles',
    summary: 'Lightweight polystyrene and charcoal fluted louvers in warm teak, graphite matte, and metallic trims.',
    highlights: ['9.5ft & 8ft Lengths', 'Quick Dry Install', 'Termite Proof'],
    image: charcoalImg,
  },
  {
    id: 'cat-09',
    code: 'AW-CAT-09',
    title: 'HDHMR & MDF Pre-Laminated & Fluted Boards',
    category: 'Wall Panels & Louvers',
    materialType: 'MDF / HDHMR Fluted Panels',
    edition: 'Deep-Routed Series',
    pages: '52 Pages • Profile Drawings',
    summary: 'High-density moisture-resistant fluted wave, reed, and geometric chevron panels built for crisp paint.',
    highlights: ['High Density 850+', 'Smooth CNC Finish', 'Moisture Guard'],
    image: mdfImg,
  },
  {
    id: 'cat-10',
    code: 'AW-CAT-10',
    title: '3D PU Stone, Marble UV & Metallic Relief Panels',
    category: 'Wall Panels & Louvers',
    materialType: 'Decorative Wall Panels',
    edition: 'Luxury Feature Wall Compendium',
    pages: '68 Pages • Installations',
    summary: 'Featherweight sculpted polyurethane rock panels, high-gloss marble UV sheets, and bronze reliefs.',
    highlights: ['Featherweight PU', 'Real Stone Texture', 'Interlocking Edges'],
    image: decorativeImg,
  },
  {
    id: 'cat-11',
    code: 'AW-CAT-11',
    title: 'Acoustic Timber Slat & PET Felt Sound Panels',
    category: 'Wall Panels & Louvers',
    materialType: 'Acoustic Wall Systems',
    edition: 'Studio & Auditorium Series',
    pages: '40 Pages • NRC Ratings',
    summary: 'Sound-absorbing walnut & ash wood slats bonded to acoustic felt for home theatres, boardrooms & cafes.',
    highlights: ['NRC 0.85 Acoustic', 'Veneered Slats', 'Zero-Echo Fit'],
    image: charcoalImg,
  },
  {
    id: 'cat-12',
    code: 'AW-CAT-12',
    title: 'Handcrafted Carved Wooden & Brass Art Panels',
    category: 'Wall Panels & Louvers',
    materialType: 'Artisan Wall Cladding',
    edition: 'Bespoke Gallery Lookbook',
    pages: '44 Pages • Custom Motifs',
    summary: 'Hand-carved timber murals, temple backdrops, and custom architectural brass-inlay feature panels.',
    highlights: ['Hand-Carved Detail', 'Custom Sizing', 'Seasoned Hardwood'],
    image: decorativeImg,
  },
  {
    id: 'cat-13',
    code: 'AW-CAT-13',
    title: 'Ultra-Gloss & Super-Matte Acrylic Laminates',
    category: 'Acrylic & Corian',
    materialType: 'Acrylic Laminates (Plain & Fluted)',
    edition: 'Modular Kitchen Studio Line',
    pages: '58 Pages • Crystal & Silk Hues',
    summary: 'Glass-like 1.5mm and 2mm acrylic sheets with anti-fingerprint nano matte and fluted cabinet profiles.',
    highlights: ['Anti-Yellowing UV', 'Anti-Fingerprint', 'Laser Edge Matched'],
    image: acrylicImg,
  },
  {
    id: 'cat-14',
    code: 'AW-CAT-14',
    title: 'Fluted Glass-Look & Shimmer Acrylic Panels',
    category: 'Acrylic & Corian',
    materialType: 'Fluted Acrylic Sheets',
    edition: 'Contemporary Kitchen & Bar',
    pages: '38 Pages • Backlit & Solid',
    summary: 'Ribbed prism and translucent-backlit acrylic flutes engineered for island bars, crockery units & vanity accents.',
    highlights: ['Translucent Options', 'Scratch Hard Coat', '8×4 ft Sheets'],
    image: acrylicImg,
  },
  {
    id: 'cat-15',
    code: 'AW-CAT-15',
    title: 'Corian & 100% Acrylic Solid Surface Countertops',
    category: 'Acrylic & Corian',
    materialType: 'Corian & Solid Surfaces',
    edition: 'Seamless Stone Library',
    pages: '76 Pages • Vein & Terrazzo',
    summary: 'Non-porous, thermoformable solid acrylic mineral sheets for invisible-joint kitchen counters, mandirs & desks.',
    highlights: ['Zero Visible Joints', '12mm & 6mm Sheets', 'Hygienic Non-Porous'],
    image: corianImg,
  },
  {
    id: 'cat-16',
    code: 'AW-CAT-16',
    title: 'WPC Water-Proof Boards, Chaukhats & Doors',
    category: 'WPC & Ceilings',
    materialType: 'WPC Structural Systems',
    edition: 'Moisture-Zero Handbook',
    pages: '50 Pages • Density & Screw Tests',
    summary: '100% termite- and water-proof WPC boards, door frames, and kitchen carcass panels for wet zones.',
    highlights: ['100% Waterproof', 'Termite Proof Forever', '5mm – 30mm'],
    image: wpcImg,
  },
  {
    id: 'cat-17',
    code: 'AW-CAT-17',
    title: 'Architectural Ceiling Soffit & Overhang Planks',
    category: 'WPC & Ceilings',
    materialType: 'Soffit Ceiling Panels',
    edition: 'Linear Roof & Eaves Vol. II',
    pages: '56 Pages • Clip Profiles',
    summary: 'Hidden-clip interlocking ceiling soffits in rich teak, walnut, and stone tones for porches & double-height lobbies.',
    highlights: ['Concealed Joinery', 'Weather Resistant', 'Warm Timber Look'],
    image: soffitImg,
  },
  {
    id: 'cat-18',
    code: 'AW-CAT-18',
    title: 'Baffle Ceilings & Modular Wall Planking Systems',
    category: 'WPC & Ceilings',
    materialType: 'Ceiling & Wall Planks',
    edition: 'Commercial & Living Interiors',
    pages: '46 Pages • Span & Section Specs',
    summary: 'Linear architectural baffle fins and rapid click-lock planks crafted for ceilings, foyers & showrooms.',
    highlights: ['Fire-Retardant', 'Acoustic Friendly', 'Fast Snap Install'],
    image: soffitImg,
  },
  {
    id: 'cat-19',
    code: 'AW-CAT-19',
    title: 'Exterior ASA Weather-Shield Plain & Fluted Sheets',
    category: 'Exterior Facades',
    materialType: 'ASA Exterior Cladding',
    edition: 'All-Season Elevation Series',
    pages: '62 Pages • UV & Rain Test Data',
    summary: 'Colour-fast polymer-capped ASA sheets and exterior louvers built to endure intense Indian sun and monsoon.',
    highlights: ['10+ Yr Colour Fast', 'Sun & Rain Tested', 'Exterior Grade'],
    image: asaImg,
  },
  {
    id: 'cat-20',
    code: 'AW-CAT-20',
    title: 'ACP, Exterior HPL & WPC Louver Facade Cladding',
    category: 'Exterior Facades',
    materialType: 'ACP / HPL & Outdoor Louvers',
    edition: 'Architectural Elevation Book',
    pages: '88 Pages • Cladding Details',
    summary: 'Fire-retardant ACP sheets, compact exterior HPL planks, and co-extruded outdoor WPC louvers & deckings.',
    highlights: ['FR Core & PVDF', 'Exterior HPL 6mm–8mm', 'Complete Elevation'],
    image: acpHplImg,
  },
];
