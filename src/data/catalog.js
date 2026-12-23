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
    title: 'Marine Plywood',
    category: 'Plywood & Boards',
    materialType: 'Plywood (BWR & IS:710)',
    edition: '2026 Master Edition',
    image: plywoodImg,
  },
  {
    id: 'cat-02',
    code: 'AW-CAT-02',
    title: 'Blockboard & Doors',
    category: 'Plywood & Boards',
    materialType: 'Blockboard & Flush Doors',
    edition: 'Joinery Series',
    image: plywoodImg,
  },
  {
    id: 'cat-03',
    code: 'AW-CAT-03',
    title: 'Natural Veneers',
    category: 'Veneers & Laminates',
    materialType: 'Natural Timber Veneers',
    edition: 'Crown Cut Collection',
    image: veneersImg,
  },
  {
    id: 'cat-04',
    code: 'AW-CAT-04',
    title: 'Recon Veneers',
    category: 'Veneers & Laminates',
    materialType: 'Reconstituted Veneers',
    edition: 'Architectural Line',
    image: veneersImg,
  },
  {
    id: 'cat-05',
    code: 'AW-CAT-05',
    title: 'Matte HPL Laminates',
    category: 'Veneers & Laminates',
    materialType: 'High-Pressure Laminates',
    edition: 'Volume IV',
    image: laminatesImg,
  },
  {
    id: 'cat-06',
    code: 'AW-CAT-06',
    title: 'Metallic Laminates',
    category: 'Veneers & Laminates',
    materialType: 'EIR & Metallic Laminates',
    edition: 'Metallurgy Series',
    image: laminatesImg,
  },
  {
    id: 'cat-07',
    code: 'AW-CAT-07',
    title: 'Wardrobe Door Skins',
    category: 'Veneers & Laminates',
    materialType: 'Door & Wardrobe Laminates',
    edition: 'Seamless Edition',
    image: mdfImg,
  },
  {
    id: 'cat-08',
    code: 'AW-CAT-08',
    title: 'Charcoal Louvers',
    category: 'Wall Panels & Louvers',
    materialType: 'Charcoal Sheets & Louvers',
    edition: 'Vol. III Profiles',
    image: charcoalImg,
  },
  {
    id: 'cat-09',
    code: 'AW-CAT-09',
    title: 'HDHMR Fluted Panels',
    category: 'Wall Panels & Louvers',
    materialType: 'MDF & HDHMR Panels',
    edition: 'Deep-Routed Series',
    image: mdfImg,
  },
  {
    id: 'cat-10',
    code: 'AW-CAT-10',
    title: '3D Marble & PU Stone',
    category: 'Wall Panels & Louvers',
    materialType: 'Decorative Wall Panels',
    edition: 'Feature Wall Book',
    image: decorativeImg,
  },
  {
    id: 'cat-11',
    code: 'AW-CAT-11',
    title: 'Acoustic Timber Slats',
    category: 'Wall Panels & Louvers',
    materialType: 'Acoustic Slat Panels',
    edition: 'Studio Series',
    image: charcoalImg,
  },
  {
    id: 'cat-12',
    code: 'AW-CAT-12',
    title: 'Carved Wall Art',
    category: 'Wall Panels & Louvers',
    materialType: 'Handcrafted Panels',
    edition: 'Artisan Lookbook',
    image: decorativeImg,
  },
  {
    id: 'cat-13',
    code: 'AW-CAT-13',
    title: 'Ultra-Gloss Acrylic',
    category: 'Acrylic & Corian',
    materialType: 'Acrylic Laminates',
    edition: 'Kitchen Studio Line',
    image: acrylicImg,
  },
  {
    id: 'cat-14',
    code: 'AW-CAT-14',
    title: 'Fluted Acrylic',
    category: 'Acrylic & Corian',
    materialType: 'Fluted Acrylic Panels',
    edition: 'Prism Edition',
    image: acrylicImg,
  },
  {
    id: 'cat-15',
    code: 'AW-CAT-15',
    title: 'Corian Solid Surface',
    category: 'Acrylic & Corian',
    materialType: 'Corian & Acrylic Solid Surfaces',
    edition: 'Seamless Stone',
    image: corianImg,
  },
  {
    id: 'cat-16',
    code: 'AW-CAT-16',
    title: 'WPC Boards & Frames',
    category: 'WPC & Ceilings',
    materialType: 'WPC Waterproof Systems',
    edition: 'Moisture-Zero',
    image: wpcImg,
  },
  {
    id: 'cat-17',
    code: 'AW-CAT-17',
    title: 'Soffit Ceilings',
    category: 'WPC & Ceilings',
    materialType: 'Architectural Soffit Panels',
    edition: 'Vol. II Ceilings',
    image: soffitImg,
  },
  {
    id: 'cat-18',
    code: 'AW-CAT-18',
    title: 'Baffle Ceiling Planks',
    category: 'WPC & Ceilings',
    materialType: 'Ceiling & Wall Planks',
    edition: 'Linear Systems',
    image: soffitImg,
  },
  {
    id: 'cat-19',
    code: 'AW-CAT-19',
    title: 'ASA Exterior Sheets',
    category: 'Exterior Facades',
    materialType: 'ASA Weather-Shield Sheets',
    edition: 'Elevation Series',
    image: asaImg,
  },
  {
    id: 'cat-20',
    code: 'AW-CAT-20',
    title: 'ACP & HPL Cladding',
    category: 'Exterior Facades',
    materialType: 'ACP & Exterior HPL',
    edition: 'Facade Compendium',
    image: acpHplImg,
  },
];
