import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = 'products.json';

/**
 * Load existing products from JSON file
 * @returns {Promise<Array>} Array of existing products
 */
export async function loadProducts() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // File doesn't exist or is invalid, return empty array
    if (error.code === 'ENOENT') {
      console.log('No existing products file found, starting fresh');
      return [];
    }
    console.error('Error loading products:', error.message);
    return [];
  }
}

/**
 * Save products to JSON file
 * @param {Array} products - Array of products to save
 */
export async function saveProducts(products) {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), 'utf-8');
    console.log(`Saved ${products.length} products to ${DATA_FILE}`);
  } catch (error) {
    console.error('Error saving products:', error.message);
    throw error;
  }
}

/**
 * Find new products by comparing with existing ones
 * @param {Array} scrapedProducts - Newly scraped products
 * @param {Array} existingProducts - Existing products from storage
 * @returns {Array} New products that weren't in existing list
 */
export function findNewProducts(scrapedProducts, existingProducts) {
  const existingLinks = new Set(existingProducts.map(p => p.link));
  return scrapedProducts.filter(product => !existingLinks.has(product.link));
}

/**
 * Merge new products with existing ones
 * @param {Array} newProducts - New products to add
 * @param {Array} existingProducts - Existing products
 * @returns {Array} Merged array of products
 */
export function mergeProducts(newProducts, existingProducts) {
  return [...existingProducts, ...newProducts];
}
