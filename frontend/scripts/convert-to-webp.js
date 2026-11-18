import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const directories = [
  path.resolve('public/images/custom'),
  path.resolve('public/images/home')
];

async function convertImages() {
  for (const dir of directories) {
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
      if (file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png')) {
        const ext = path.extname(file);
        const base = path.basename(file, ext);
        const inputPath = path.join(dir, file);
        const outputPath = path.join(dir, `${base}.webp`);
        
        try {
          const info = await sharp(inputPath)
            .webp({ quality: 85, effort: 6 })
            .toFile(outputPath);
          
          const inSize = (fs.statSync(inputPath).size / 1024).toFixed(1);
          const outSize = (info.size / 1024).toFixed(1);
          const savings = (((fs.statSync(inputPath).size - info.size) / fs.statSync(inputPath).size) * 100).toFixed(1);
          
          console.log(`[WebP] Converted ${file} (${inSize} KB) -> ${base}.webp (${outSize} KB) [Savings: ${savings}%]`);
        } catch (err) {
          console.error(`Error converting ${file}:`, err);
        }
      }
    }
  }
}

convertImages();
