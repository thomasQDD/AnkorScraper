import { WebhookClient, EmbedBuilder } from 'discord.js';

/**
 * Send notification to Discord via webhook
 * @param {string} webhookUrl - Discord webhook URL
 * @param {Array} newProducts - Array of new products to notify
 */
export async function sendDiscordNotification(webhookUrl, newProducts) {
  if (!webhookUrl) {
    console.error('Discord webhook URL not configured');
    return;
  }

  if (!newProducts || newProducts.length === 0) {
    console.log('No new products to notify');
    return;
  }

  try {
    const webhookClient = new WebhookClient({ url: webhookUrl });

    for (const product of newProducts) {
      const embed = new EmbedBuilder()
        .setColor(0x5865F2) // Discord blurple color
        .setTitle('🆕 Nouveau produit Pokémon détecté!')
        .addFields(
          { name: '📦 Produit', value: product.title, inline: false },
          { name: '🔗 Lien', value: product.link, inline: false }
        )
        .setTimestamp()
        .setFooter({ text: 'Ankorstore Scraper' });

      await webhookClient.send({
        username: 'Ankorstore Bot',
        embeds: [embed],
      });

      console.log(`✅ Discord notification sent for: ${product.title}`);
    }

    // Destroy the webhook client
    webhookClient.destroy();

  } catch (error) {
    console.error('Error sending Discord notification:', error.message);
    throw error;
  }
}
