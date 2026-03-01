const { chromium } = require("playwright");

async function generatePdf(htmlContent, outputPath) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Print CSS enable 
  await page.emulateMedia({ media: "print" });

  // Load HTML
await page.setContent(htmlContent, { waitUntil: "networkidle" });

  // Small wait so fonts/images settle (local file paths)
  await page.waitForTimeout(300);

  await page.pdf({
    path: outputPath,
    format: "A4",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    preferCSSPageSize: true
  });

  await browser.close();
}

module.exports = generatePdf;