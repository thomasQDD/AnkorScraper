import puppeteer from 'puppeteer';

/**
 * Scrape products from Ankorstore Pokemon brand page
 * @param {string} url - The URL to scrape
 * @returns {Promise<Array>} Array of products with title and link
 */
export async function scrapeProducts(url) {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();

    // Set user agent to avoid detection
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

    console.log('Loading page...');
    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 60000
    });

    // Wait for the catalog grid to be present
    await page.waitForSelector('.catalog-grid', { timeout: 30000 });

    console.log('Extracting products...');

    // Extract products
    const products = await page.evaluate(() => {
      const items = [];
      const catalogGrid = document.querySelector('.catalog-grid');

      if (!catalogGrid) {
        return items;
      }

      // Find all product name elements
      const productNames = catalogGrid.querySelectorAll('h3.card-product-names__product-name-text');

      productNames.forEach(nameElement => {
        // Find the parent link element
        let linkElement = nameElement.closest('a');

        if (linkElement && linkElement.href) {
          const title = nameElement.textContent.trim();
          const link = linkElement.href;

          items.push({
            title,
            link,
            scrapedAt: new Date().toISOString()
          });
        }
      });

      return items;
    });

    console.log(`Found ${products.length} products`);
    return products;

  } catch (error) {
    console.error('Error during scraping:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}
