# Ankorstore Scraper

Un scraper Node.js pour surveiller les nouveaux produits Pokémon sur Ankorstore et envoyer des notifications Discord.

## Fonctionnalités

- 🔍 Scrape automatique de la page produits Pokémon sur Ankorstore
- ⏰ Exécution toutes les minutes
- 💾 Sauvegarde des produits dans un fichier JSON
- 🔔 Notifications Discord pour chaque nouveau produit
- 📦 Détection intelligente des nouveaux articles

## Prérequis

- Node.js (version 18 ou supérieure)
- npm ou pnpm
- Un serveur Discord avec un webhook configuré

## Installation

1. Clonez le repository ou téléchargez les fichiers

2. Installez les dépendances :
```bash
npm install
```

3. Configurez les variables d'environnement :
```bash
cp .env.example .env
```

4. Éditez le fichier `.env` et ajoutez votre webhook Discord :
```env
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN
```

### Comment créer un webhook Discord

1. Ouvrez votre serveur Discord
2. Allez dans **Paramètres du serveur** → **Intégrations** → **Webhooks**
3. Cliquez sur **Nouveau Webhook**
4. Donnez-lui un nom (ex: "Ankorstore Bot")
5. Sélectionnez le canal où vous voulez recevoir les notifications
6. Cliquez sur **Copier l'URL du Webhook**
7. Collez l'URL dans votre fichier `.env`

## Utilisation

Démarrez le scraper :
```bash
npm start
```

Le scraper va :
1. S'exécuter immédiatement au démarrage
2. Continuer à s'exécuter toutes les minutes
3. Envoyer une notification Discord pour chaque nouveau produit détecté

## Structure du projet

```
AnkorScraper/
├── src/
│   ├── index.js       # Point d'entrée et planification cron
│   ├── scraper.js     # Logique de scraping avec Puppeteer
│   ├── discord.js     # Envoi de notifications Discord
│   └── storage.js     # Gestion du fichier JSON
├── package.json
├── .env.example
├── .env              # À créer (ignoré par git)
├── products.json     # Créé automatiquement
└── README.md
```

## Fichier de données

Les produits sont sauvegardés dans `products.json` avec la structure suivante :
```json
[
  {
    "title": "Nom du produit",
    "link": "https://fr.ankorstore.com/...",
    "scrapedAt": "2025-01-07T10:30:00.000Z"
  }
]
```

## Format des notifications Discord

Chaque notification inclut :
- 📦 Titre du produit
- 🔗 Lien direct vers le produit
- ⏰ Horodatage

## Arrêter le scraper

Pour arrêter le scraper, utilisez `Ctrl+C` dans le terminal.

## Dépannage

### Le scraper ne trouve pas de produits
- Vérifiez que l'URL est correcte dans `.env`
- Les sélecteurs CSS peuvent avoir changé sur le site
- Vérifiez les logs pour plus de détails

### Pas de notification Discord
- Vérifiez que l'URL du webhook est correcte
- Assurez-vous que le webhook n'a pas été supprimé du serveur Discord
- Vérifiez les logs pour les erreurs

### Erreurs Puppeteer
- Sur certains systèmes, vous devrez peut-être installer des dépendances supplémentaires
- Linux : `sudo apt-get install -y chromium-browser`
- macOS : Puppeteer devrait fonctionner sans configuration supplémentaire

## Notes

- Le scraper utilise Puppeteer en mode headless
- Les produits déjà détectés ne déclencheront pas de nouvelle notification
- Le fichier `products.json` grandit au fil du temps avec chaque nouveau produit détecté
