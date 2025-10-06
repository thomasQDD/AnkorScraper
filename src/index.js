import dotenv from 'dotenv';
import cron from 'node-cron';
import { scrapeProducts } from './scraper.js';
import { sendDiscordNotification } from './discord.js';
import { loadProducts, saveProducts, findNewProducts, mergeProducts } from './storage.js';

// Load environment variables
dotenv.config();

const ANKORSTORE_URL = process.env.ANKORSTORE_URL || 'https://fr.ankorstore.com/brand/pokemon-41245';
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

/**
 * Main scraping function
 */
async function runScraper() {
  console.log('\n🔄 Starting scrape at', new Date().toLocaleString('fr-FR'));

  try {
    // Load existing products
    const existingProducts = await loadProducts();
    console.log(`📦 Loaded ${existingProducts.length} existing products`);

    // Scrape current products
    const scrapedProducts = await scrapeProducts(ANKORSTORE_URL);

    // Find new products
    const newProducts = findNewProducts(scrapedProducts, existingProducts);

    if (newProducts.length > 0) {
      console.log(`🆕 Found ${newProducts.length} new product(s)!`);

      // Send Discord notifications
      await sendDiscordNotification(DISCORD_WEBHOOK_URL, newProducts);

      // Merge and save products
      const allProducts = mergeProducts(newProducts, existingProducts);
      await saveProducts(allProducts);

      console.log('✅ New products saved and notifications sent');
    } else {
      console.log('ℹ️  No new products found');
    }

  } catch (error) {
    console.error('❌ Error during scraping:', error.message);
  }

  console.log('---');
}

// Run immediately on start
console.log('🚀 Ankorstore Scraper started');
console.log(`🔗 Monitoring: ${ANKORSTORE_URL}`);
console.log('⏰ Running every minute...\n');

runScraper();

// Schedule to run every minute
cron.schedule('* * * * *', () => {
  runScraper();
});
