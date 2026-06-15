import https from 'https';

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    }, (response) => {
      let data = '';
      response.on('data', (chunk) => {
        data += chunk;
      });
      response.on('end', () => {
        resolve(data);
      });
    }).on('error', reject);
  });
}

async function run() {
  try {
    console.log("Fetching Unsplash search page...");
    const html = await fetchPage('https://unsplash.com/s/photos/pizza-box');
    
    // Look for links like href="/photos/something-v2yJv-Y-p_c"
    const regex = /href="\/photos\/([a-zA-Z0-9\-]+)"/g;
    const matches = new Set();
    let match;
    while ((match = regex.exec(html)) !== null) {
      // The ID is usually the last part after a hyphen, or the whole slug if no hyphen.
      const slug = match[1];
      const parts = slug.split('-');
      const id = parts[parts.length - 1];
      // Only keep alphanumeric strings of length 11 or similar standard Unsplash IDs
      if (id.length >= 8 && id.length <= 15) {
        matches.add(id);
      }
    }
    
    console.log("Found Photo IDs:");
    console.log(Array.from(matches).slice(0, 30));
  } catch (err) {
    console.error("Error:", err);
  }
}

run();
