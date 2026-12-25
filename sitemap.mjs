import fs from 'node:fs';
 
const SITE = 'https://kozochka.org';
const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

const images = data.map(({ image }) => {
  const path = image.replace('/full/', '/webp/').replace(/\.(jpe?g|png|gif)$/i, '.webp');
  const url = `${SITE}/${encodeURI(path)}`.replace(/&/g, '&amp;');
  return `    <image:image><image:loc>${url}</image:loc></image:image>`;
});
 
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE}/</loc>
${images.join('\n')}
  </url>
</urlset>
`);
 
console.log(`${images.length}`);