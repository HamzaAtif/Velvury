export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  colors: string[];
  sizes: string[];
  imageColor: string;
  tags: string[];
  description: string;
  fabric: string;
  care: string;
  gender: 'men' | 'women' | 'unisex';
}

export const CATEGORIES = [
  { slug: 'shop', label: 'Shop All' },
  { slug: 'womens-pret', label: "Women's Pret" },
  { slug: 'womens-velvet', label: "Women's Velvet" },
  { slug: 'womens-unstitched', label: "Women's Unstitched" },
  { slug: 'mens-pret', label: "Men's Pret" },
  { slug: 'mens-khaddar', label: "Men's Khaddar" },
  { slug: 'eid-specials', label: 'Eid Festive' },
];

export const PAKISTAN_PROVINCES = [
  'Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Islamabad Capital Territory', 'Azad Kashmir', 'Gilgit-Baltistan',
];

export const PAKISTAN_CITIES: Record<string, string[]> = {
  'Punjab': ['Lahore', 'Faisalabad', 'Rawalpindi', 'Multan', 'Gujranwala', 'Sialkot'],
  'Sindh': ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana'],
  'Khyber Pakhtunkhwa': ['Peshawar', 'Mardan', 'Abbottabad', 'Swat'],
  'Balochistan': ['Quetta', 'Gwadar', 'Turbat'],
  'Islamabad Capital Territory': ['Islamabad'],
  'Azad Kashmir': ['Muzaffarabad', 'Mirpur'],
  'Gilgit-Baltistan': ['Gilgit', 'Skardu'],
};

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Velvet Noir Kurta', category: 'womens-velvet', price: 6999, originalPrice: 8499, colors: ['#1a1a2e', '#4A0E0E'], sizes: ['S', 'M', 'L', 'XL'], imageColor: 'bg-[#1a1a2e]', tags: ['New Arrival', 'Festive'], description: 'Premium micro-velvet with intricate zari work on neck and sleeves.', fabric: '100% Micro Velvet, Zari Embroidery', care: 'Dry clean only. Store flat.', gender: 'women' },
  { id: '2', name: 'Classic Khaddar Suit', category: 'mens-khaddar', price: 4500, colors: ['#556B2F', '#2F4F4F'], sizes: ['M', 'L', 'XL', 'XXL'], imageColor: 'bg-[#556B2F]', tags: ['Everyday'], description: 'Hand-loomed khaddar for the perfect winter silhouette.', fabric: 'Pure Khaddar, Handwoven', care: 'Machine wash cold. Line dry.', gender: 'men' },
  { id: '3', name: 'Emerald Festive Ensemble', category: 'eid-specials', price: 7999, originalPrice: 9999, colors: ['#2E4A3E', '#D4AF37'], sizes: ['S', 'M', 'L'], imageColor: 'bg-[#2E4A3E]', tags: ['Eid Collection', 'Bestseller'], description: 'Luxurious silk-blend ensemble with gold thread embroidery.', fabric: 'Silk Blend with Zardozi', care: 'Dry clean only.', gender: 'women' },
  { id: '4', name: 'Ivory Lawn Kurta', category: 'womens-pret', price: 2999, colors: ['#FAF0E6', '#E8D5B7'], sizes: ['XS', 'S', 'M', 'L', 'XL'], imageColor: 'bg-[#FAF0E6]', tags: ['Everyday'], description: 'Breezy lawn kurta with delicate chikankari borders.', fabric: 'Premium Lawn Cotton', care: 'Hand wash recommended.', gender: 'women' },
  { id: '5', name: 'Maroon Sherwani', category: 'eid-specials', price: 12999, colors: ['#800000', '#2C1810'], sizes: ['M', 'L', 'XL'], imageColor: 'bg-[#800000]', tags: ['Eid Collection', 'Premium'], description: 'Royal sherwani with gold button detailing and mandarin collar.', fabric: 'Blended Wool with Silk Lining', care: 'Professional dry clean only.', gender: 'men' },
  { id: '6', name: 'Dusty Rose Velvet Set', category: 'womens-velvet', price: 5999, colors: ['#BC8F8F', '#8B6969'], sizes: ['S', 'M', 'L'], imageColor: 'bg-[#BC8F8F]', tags: ['New Arrival'], description: 'Soft velvet two-piece with pearl accents on the neckline.', fabric: 'Italian Velvet, Pearl Detailing', care: 'Dry clean only.', gender: 'women' },
  { id: '7', name: 'Charcoal Waistcoat Suit', category: 'mens-pret', price: 5499, colors: ['#36454F', '#1C1C1C'], sizes: ['M', 'L', 'XL', 'XXL'], imageColor: 'bg-[#36454F]', tags: ['Bestseller'], description: 'Three-piece waistcoat suit with contrast stitching.', fabric: 'Tropical Wool Blend', care: 'Dry clean recommended.', gender: 'men' },
  { id: '8', name: 'Unstitched Organza Panel', category: 'womens-unstitched', price: 3499, colors: ['#FFF8DC', '#DEB887'], sizes: ['Unstitched'], imageColor: 'bg-[#FFF8DC]', tags: ['New Arrival'], description: 'Embroidered organza front panel with printed chiffon dupatta.', fabric: 'Organza, Chiffon Dupatta', care: 'Gentle wash. Iron inside out.', gender: 'women' },
  { id: '9', name: 'Navy Shalwar Kameez', category: 'mens-pret', price: 3999, colors: ['#1B2A4A', '#2C3E50'], sizes: ['S', 'M', 'L', 'XL'], imageColor: 'bg-[#1B2A4A]', tags: ['Everyday'], description: 'Classic navy with minimal embroidery on the collar.', fabric: 'Wash & Wear', care: 'Machine washable.', gender: 'men' },
  { id: '10', name: 'Gold Tissue Dupatta', category: 'eid-specials', price: 2499, colors: ['#D4AF37', '#B8860B'], sizes: ['Free Size'], imageColor: 'bg-[#D4AF37]', tags: ['Eid Collection', 'Accessory'], description: 'Shimmering gold tissue dupatta with scalloped edges.', fabric: 'Tissue Silk', care: 'Dry clean only.', gender: 'women' },
  { id: '11', name: 'Olive Kurta Pajama', category: 'mens-khaddar', price: 4999, colors: ['#556B2F', '#6B8E23'], sizes: ['M', 'L', 'XL'], imageColor: 'bg-[#6B8E23]', tags: ['Winter'], description: 'Warm khaddar kurta with matching pajama in earthy olive.', fabric: 'Pure Khaddar', care: 'Machine wash cold.', gender: 'men' },
  { id: '12', name: 'Plum Velvet Shawl', category: 'womens-velvet', price: 3999, colors: ['#4A0E2E', '#2E0219'], sizes: ['Free Size'], imageColor: 'bg-[#4A0E2E]', tags: ['Festive'], description: 'Rich plum velvet shawl with kashmiri threadwork border.', fabric: 'Velvet with Kashmiri Embroidery', care: 'Dry clean only.', gender: 'women' },
  { id: '13', name: 'Sage Lawn 3-Piece', category: 'womens-pret', price: 4299, colors: ['#9CAF88', '#7A9A65'], sizes: ['S', 'M', 'L', 'XL'], imageColor: 'bg-[#9CAF88]', tags: ['Everyday', 'New Arrival'], description: 'Fresh sage lawn with printed trouser and chiffon dupatta.', fabric: 'Lawn Cotton, Chiffon', care: 'Gentle machine wash.', gender: 'women' },
  { id: '14', name: 'Midnight Blue Sherwani', category: 'eid-specials', price: 11999, colors: ['#191970', '#0C0C3E'], sizes: ['M', 'L', 'XL'], imageColor: 'bg-[#191970]', tags: ['Eid Collection', 'Premium'], description: 'Deep blue sherwani with silver kora dabka work.', fabric: 'Raw Silk with Silver Embroidery', care: 'Professional dry clean.', gender: 'men' },
  { id: '15', name: 'Peach Unstitched Suit', category: 'womens-unstitched', price: 3999, originalPrice: 4999, colors: ['#FFDAB9', '#EEC591'], sizes: ['Unstitched'], imageColor: 'bg-[#FFDAB9]', tags: ['Bestseller'], description: 'Delicate peach cotton suit with machine embroidery.', fabric: 'Swiss Cotton, Cambric Trouser', care: 'Hand wash recommended.', gender: 'women' },
  { id: '16', name: 'Rust Khaddar Kurta', category: 'mens-khaddar', price: 3799, colors: ['#8B4513', '#A0522D'], sizes: ['M', 'L', 'XL', 'XXL'], imageColor: 'bg-[#8B4513]', tags: ['Winter', 'Everyday'], description: 'Earthy rust khaddar with subtle herringbone weave.', fabric: 'Herringbone Khaddar', care: 'Machine wash cold.', gender: 'men' },
  { id: '17', name: 'Burgundy Velvet Anarkali', category: 'womens-velvet', price: 8999, colors: ['#722F37', '#5C1A24'], sizes: ['S', 'M', 'L'], imageColor: 'bg-[#722F37]', tags: ['Festive', 'Premium'], description: 'Floor-length velvet anarkali with gold gota kinari detailing.', fabric: 'Premium Velvet, Gota Kinari', care: 'Dry clean only.', gender: 'women' },
  { id: '18', name: 'White Shalwar Kameez', category: 'mens-pret', price: 2999, colors: ['#FAFAFA', '#F0F0F0'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], imageColor: 'bg-[#E8E8E8]', tags: ['Everyday', 'Bestseller'], description: 'Classic white with clean tailoring for every occasion.', fabric: 'Premium Wash & Wear', care: 'Machine washable.', gender: 'men' },
  { id: '19', name: 'Teal Festive Kurta', category: 'eid-specials', price: 5999, colors: ['#008080', '#006060'], sizes: ['S', 'M', 'L', 'XL'], imageColor: 'bg-[#008080]', tags: ['Eid Collection'], description: 'Vibrant teal with mirror work and sequin borders.', fabric: 'Silk Blend, Mirror Work', care: 'Dry clean recommended.', gender: 'women' },
  { id: '20', name: 'Cream Unstitched Bridal', category: 'womens-unstitched', price: 14999, colors: ['#FFFDD0', '#F5DEB3'], sizes: ['Unstitched'], imageColor: 'bg-[#FFFDD0]', tags: ['Bridal', 'Premium'], description: 'Luxurious bridal unstitched with heavy hand embroidery.', fabric: 'Net with Silk Inner, Hand Embroidery', care: 'Professional dry clean only.', gender: 'women' },
  { id: '21', name: 'Beige Linen Kurta', category: 'mens-pret', price: 3299, colors: ['#F5F5DC', '#D2B48C'], sizes: ['M', 'L', 'XL'], imageColor: 'bg-[#D2B48C]', tags: ['Summer', 'New Arrival'], description: 'Light linen kurta perfect for warm weather styling.', fabric: 'Pure Linen', care: 'Gentle wash. Iron while damp.', gender: 'men' },
  { id: '22', name: 'Black Velvet Cape', category: 'womens-velvet', price: 6499, colors: ['#0C0C0C', '#1A1A1A'], sizes: ['Free Size'], imageColor: 'bg-[#1A1A1A]', tags: ['New Arrival', 'Statement'], description: 'Dramatic velvet cape with satin lining and tassel ties.', fabric: 'Velvet with Satin Lining', care: 'Dry clean only.', gender: 'women' },
  { id: '23', name: 'Printed Lawn Unstitched', category: 'womens-unstitched', price: 2799, colors: ['#E6E6FA', '#B0C4DE'], sizes: ['Unstitched'], imageColor: 'bg-[#B0C4DE]', tags: ['Summer', 'Everyday'], description: 'Digital printed lawn with embroidered patches.', fabric: 'Digital Print Lawn', care: 'Hand wash cold.', gender: 'women' },
  { id: '24', name: 'Forest Green Kurta', category: 'mens-khaddar', price: 4299, colors: ['#228B22', '#006400'], sizes: ['M', 'L', 'XL'], imageColor: 'bg-[#228B22]', tags: ['Winter'], description: 'Deep forest green khaddar with wooden button details.', fabric: 'Premium Khaddar', care: 'Machine wash cold.', gender: 'men' },
  { id: '25', name: 'Rose Gold Festive Set', category: 'eid-specials', price: 9499, originalPrice: 11999, colors: ['#B76E79', '#C9A9A6'], sizes: ['S', 'M', 'L'], imageColor: 'bg-[#B76E79]', tags: ['Eid Collection', 'Bestseller'], description: 'Rose gold tissue set with pearl and crystal embellishments.', fabric: 'Tissue Silk, Crystal Work', care: 'Professional dry clean.', gender: 'women' },
];

export const SIZE_CHART = {
  XS: { chest: '32"', waist: '26"', hip: '34"', length: '36"' },
  S: { chest: '34"', waist: '28"', hip: '36"', length: '37"' },
  M: { chest: '36"', waist: '30"', hip: '38"', length: '38"' },
  L: { chest: '38"', waist: '32"', hip: '40"', length: '39"' },
  XL: { chest: '40"', waist: '34"', hip: '42"', length: '40"' },
  XXL: { chest: '42"', waist: '36"', hip: '44"', length: '41"' },
};
