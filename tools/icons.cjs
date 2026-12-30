// Render our own vector master at each target size. No external image service or fonts.
const fs = require('node:fs');
const { chromium } = require('playwright');
const source = fs.readFileSync('icons/calculator.svg', 'utf8');
const targets = {
  'apple-touch-icon': 180,
  'apple-touch-icon-167': 167,
  'apple-touch-icon-152': 152,
  'icon-192': 192,
  'icon-512': 512,
  'maskable-192': 192,
  'maskable-512': 512,
  'favicon-32': 32,
};

async function main() {
  const browser = await chromium.launch({
    channel:
      process.env.CHROME_CHANNEL || (fs.existsSync(chromium.executablePath()) ? 'chromium' : 'chrome'),
  });
  try {
    const page = await browser.newPage();
    for (const [name, size] of Object.entries(targets)) {
      // Keep the foreground in the Android safe circle (radius 40% of the image).
      const svg = name.startsWith('maskable')
        ? source.replace('id="face"', 'id="face" transform="translate(64 64) scale(.75)"')
        : source;
      const png = await page.evaluate(
        async ({ svg, size }) => {
          const image = new Image();
          image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
          await image.decode();
          const canvas = document.createElement('canvas');
          canvas.width = canvas.height = size;
          canvas.getContext('2d', { alpha: false }).drawImage(image, 0, 0, size, size);
          return canvas.toDataURL('image/png').split(',')[1];
        },
        { svg, size },
      );
      fs.writeFileSync('icons/' + name + '.png', Buffer.from(png, 'base64'));
    }
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
