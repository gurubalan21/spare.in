const https = require('https');
const fs = require('fs');
const path = require('path');

const options = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
  }
};

const file = fs.createWriteStream(path.join(__dirname, 'client', 'src', 'assets', 'brands', 'hero.svg'));
https.get('https://upload.wikimedia.org/wikipedia/commons/d/d4/Hero_MotoCorp_Logo.svg', options, (res) => {
  res.pipe(file);
  file.on('finish', () => console.log('Hero logo downloaded'));
});

const file2 = fs.createWriteStream(path.join(__dirname, 'client', 'src', 'assets', 'brands', 'bajaj.svg'));
https.get('https://upload.wikimedia.org/wikipedia/commons/9/90/Bajaj_Auto_logo.svg', options, (res) => {
  res.pipe(file2);
  file2.on('finish', () => console.log('Bajaj logo downloaded'));
});

const file3 = fs.createWriteStream(path.join(__dirname, 'client', 'src', 'assets', 'brands', 'suzuki.svg'));
https.get('https://upload.wikimedia.org/wikipedia/commons/1/12/Suzuki_logo_2.svg', options, (res) => {
  res.pipe(file3);
  file3.on('finish', () => console.log('Suzuki logo downloaded'));
});

const file4 = fs.createWriteStream(path.join(__dirname, 'client', 'src', 'assets', 'brands', 'ktm.svg'));
https.get('https://upload.wikimedia.org/wikipedia/commons/c/cd/KTM-Logo.svg', options, (res) => {
  res.pipe(file4);
  file4.on('finish', () => console.log('KTM logo downloaded'));
});

const file5 = fs.createWriteStream(path.join(__dirname, 'client', 'src', 'assets', 'brands', 'royalenfield.svg'));
https.get('https://upload.wikimedia.org/wikipedia/commons/c/c5/Royal_Enfield_logo.svg', options, (res) => {
  res.pipe(file5);
  file5.on('finish', () => console.log('RE logo downloaded'));
});

const file6 = fs.createWriteStream(path.join(__dirname, 'client', 'src', 'assets', 'brands', 'mahindra.svg'));
https.get('https://upload.wikimedia.org/wikipedia/commons/e/e0/Mahindra_and_Mahindra_Logo.svg', options, (res) => {
  res.pipe(file6);
  file6.on('finish', () => console.log('Mahindra logo downloaded'));
});
