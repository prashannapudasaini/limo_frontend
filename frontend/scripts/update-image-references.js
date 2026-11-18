import fs from 'fs';
import path from 'path';

const customImages = [
  'airport-tarmac',
  'fleet-escalade-front',
  'fleet-sedan',
  'fleet-suv',
  'hero-jet-limo',
  'service-airport',
  'service-chauffeur',
  'service-corporate',
  'service-events',
  'why-passenger'
];

function walk(dir, callback) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath, callback);
    } else if (file.endsWith('.jsx') || file.endsWith('.js') || file.endsWith('.html')) {
      callback(fullPath);
    }
  }
}

let totalReplacements = 0;

walk(path.resolve('src'), (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  for (const img of customImages) {
    const target1 = `/images/custom/${img}.jpg`;
    const replace1 = `/images/custom/${img}.webp`;
    if (content.includes(target1)) {
      content = content.replaceAll(target1, replace1);
      changed = true;
      totalReplacements++;
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated images in: ${path.relative(process.cwd(), filePath)}`);
  }
});

console.log(`Total image references upgraded to modern WebP: ${totalReplacements}`);
