const fs = require('fs');

const text = fs.readFileSync('imagesinfo.txt', 'utf8');

const products = [];
const blocks = text.split(/Image \d+:/).slice(1);

let idCounter = 1;

let sql = `-- Supabase Schema for Velvury\n\nCREATE EXTENSION IF NOT EXISTS "uuid-ossp";\n\n`;
sql += `CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  legacy_id TEXT,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  images TEXT[] NOT NULL,
  category TEXT NOT NULL,
  sizes TEXT[] NOT NULL,
  colors TEXT[] NOT NULL,
  description TEXT NOT NULL,
  is_eid_special BOOLEAN DEFAULT false,
  in_stock INTEGER DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);\n\n`;

sql += `CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  address_json JSONB NOT NULL,
  items_json JSONB NOT NULL,
  total NUMERIC NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);\n\n-- Insert sample data mapped from imagesinfo.txt\n\n`;

for (let block of blocks) {
  const lines = block.split('\n').map(l => l.trim()).filter(l => l);
  if (lines.length < 3) continue;

  let name = lines[0];
  let inStockMatch = lines.find(l => l.includes('in stock'));
  let inStock = inStockMatch ? parseInt(inStockMatch) : 10;
  
  // Extract bullet points
  const bullets = lines.filter(l => l.startsWith('•'));
  const categoryMatch = bullets.find(l => l.includes('Shirt Fabric:') || l.includes('Fabric:'));
  let fabric = categoryMatch ? categoryMatch.replace('• Shirt Fabric:', '').replace('• Fabric:', '').trim() : 'Premium Fabric';
  
  const colorMatch = bullets.find(l => l.includes('Color:'));
  let color = colorMatch ? colorMatch.replace('• Color:', '').trim() : 'Multicolor';

  const descLines = lines.filter(l => !l.startsWith('•') && !l.includes('in stock') && !l.startsWith('Image') && !l.startsWith('Rs.') && !l.match(/^\d+$/) && !l.includes('-%') && l.length > 50);
  const description = descLines.join(' ');

  // Look for sizes
  let sizes = ['Unstitched'];
  const textLower = block.toLowerCase() + " " + name.toLowerCase();
  if (textLower.includes('stitched') || textLower.includes('medium') || textLower.includes('large') || textLower.includes('small') || textLower.includes('standard size')) {
    sizes = [];
    if (block.includes('Small') || textLower.includes('small')) sizes.push('Small');
    if (block.includes('Medium') || textLower.includes('medium')) sizes.push('Medium');
    if (block.includes('Large') || textLower.includes('large')) sizes.push('Large');
    if (block.includes('Standard Size')) sizes.push('Standard Size');
    if (sizes.length === 0) sizes = ['Standard Size'];
  }

  // Price rule from instructions: "All of suits should increased to a price of 1500."
  let price = 1500;

  // Determine if it's an Eid Special
  const is_eid_special = textLower.includes('eid') || (name.toLowerCase().includes('eid'));

  // Define Category
  let category = 'Women Pret';
  if (is_eid_special) category = 'Eid Specials';
  else if (name.toLowerCase().includes('unstitched') || textLower.includes('unstitched')) category = 'Unstitched';
  else if (name.toLowerCase().includes('shawl') || name.toLowerCase().includes('dupatta')) category = 'Accessories';

  // Images
  const images = [`/images/Image ${idCounter}.jpg`];

  products.push({
    id: idCounter.toString(),
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 60),
    name,
    price,
    images,
    category,
    sizes,
    colors: color ? [color] : [],
    description: description || name,
    is_eid_special,
    in_stock: inStock
  });

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 60);
  sql += `INSERT INTO products (legacy_id, slug, name, price, images, category, sizes, colors, description, is_eid_special)
VALUES ('${idCounter}', '${slug.replace(/'/g, "''")}', '${name.replace(/'/g, "''")}', ${price}, ARRAY['${images.join("','")}'], '${category}', ARRAY['${sizes.join("','")}'], ARRAY['${color.replace(/'/g, "''")}'], '${description.replace(/'/g, "''")}', ${is_eid_special});\n`;

  idCounter++;
}

fs.writeFileSync('supabase-schema.sql', sql);
fs.writeFileSync('products.json', JSON.stringify({ products }, null, 2));

console.log('Successfully generated products.json and supabase-schema.sql');
