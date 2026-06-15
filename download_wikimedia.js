import https from 'https';
import fs from 'fs';

const url = 'https://upload.wikimedia.org/wikipedia/commons/1/18/Pizza_Box.jpg';
const dest = 'src/assets/hero-pizza-box.png';

const file = fs.createWriteStream(dest);
https.get(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
  }
}, (response) => {
  if (response.statusCode !== 200) {
    console.error(`Failed to download, status: ${response.statusCode}`);
    return;
  }
  response.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Successfully downloaded pizza box image from Wikimedia');
  });
}).on('error', (err) => {
  console.error('Download error:', err);
});
