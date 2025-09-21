module.exports = [
  // Default middlewares
  "strapi::errors",
  "strapi::security",
  "strapi::cors",
  "strapi::poweredBy",
  "strapi::logger",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",

  // Security config (important for Azure Blob)
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "default-src": ["'self'"],
          "connect-src": ["'self'", "https:"],
          "img-src": [
            "'self'",
            "data:",
            "blob:",
            "dl.airtable.com", // Needed for older Strapi < 4.10.6
            "https://market-assets.strapi.io", // Needed for Strapi >= 4.10.6
            `https://${process.env.AZURE_ACCOUNT_NAME}.blob.core.windows.net`,
            process.env.AZURE_CDN_BASE_URL || "", // Optional CDN
          ],
          "media-src": [
            "'self'",
            "data:",
            "blob:",
            "dl.airtable.com",
            `https://${process.env.AZURE_ACCOUNT_NAME}.blob.core.windows.net`,
            process.env.AZURE_CDN_BASE_URL || "",
          ],
          "script-src": ["'self'", "'unsafe-inline'", "https:"],
          "style-src": ["'self'", "'unsafe-inline'", "https:"],
          "font-src": ["'self'", "https:", "data:"],
          "frame-src": ["'self'", "https:"],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
];
