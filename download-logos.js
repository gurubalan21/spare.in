const https = require('https');
const fs = require('fs');
const path = require('path');

const brands = [
  { name: 'hero', url: 'https://cdn.worldvectorlogo.com/logos/hero-motocorp.svg' },
  { name: 'honda', url: 'https://cdn.worldvectorlogo.com/logos/honda-motorcycles-1.svg' },
  { name: 'yamaha', url: 'https://cdn.worldvectorlogo.com/logos/yamaha-2.svg' },
  { name: 'tvs', url: 'https://cdn.worldvectorlogo.com/logos/tvs.svg' },
  { name: 'bajaj', url: 'https://cdn.worldvectorlogo.com/logos/bajaj-auto.svg' },
  { name: 'suzuki', url: 'https://cdn.worldvectorlogo.com/logos/suzuki-logo.svg' },
  { name: 'ktm', url: 'https://cdn.worldvectorlogo.com/logos/ktm-1.svg' },
  { name: 'royalenfield', url: 'https://cdn.worldvectorlogo.com/logos/royal-enfield-1.svg' },
  { name: 'mahindra', url: 'https://cdn.worldvectorlogo.com/logos/mahindra-and-mahindra-1.svg' },
  { name: 'tata', url: 'https://cdn.worldvectorlogo.com/logos/tata-1.svg' },
  { name: 'hyundai', url: 'https://cdn.worldvectorlogo.com/logos/hyundai-motor-company-2.svg' },
  { name: 'marutisuzuki', url: 'https://cdn.worldvectorlogo.com/logos/maruti-suzuki.svg' }
];

const destDir = path.join(__dirname, 'client', 'src', 'assets', 'brands');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

brands.forEach(brand => {
  const destPath = path.join(destDir, brand.name + '.svg');
  
  https.get(brand.url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  }, (res) => {
    if (res.statusCode === 200 || res.statusCode === 301 || res.statusCode === 302) {
      if (res.statusCode === 301 || res.statusCode === 302) {
         console.log(`Redirect for ${brand.name} to ${res.headers.location}`);
      } else {
         const file = fs.createWriteStream(destPath);
         res.pipe(file);
      }
    } else {
      console.log(`Failed to download ${brand.name}: ${res.statusCode}`);
    }
  }).on('error', (err) => {
    console.log(`Error downloading ${brand.name}: ${err.message}`);
  });
});
