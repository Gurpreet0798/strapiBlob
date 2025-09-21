module.exports = ({ env }) => ({
  upload: {
    config: {
      provider: "strapi-provider-upload-azure-sa",
      providerOptions: {
        account: env("AZURE_ACCOUNT_NAME"),
        sasToken: env("AZURE_SAS_TOKEN"), // ✅ only SAS
        // accountKey: env("AZURE_ACCOUNT_KEY"), // ❌ REMOVE / comment
        containerName: env("AZURE_CONTAINER_NAME"),
        defaultPath: env("AZURE_DEFAULT_PATH", "uploads"),
        serviceBaseURL: `https://${env("AZURE_ACCOUNT_NAME")}.blob.core.windows.net`,
        defaultCacheControl: env(
          "AZURE_DEFAULT_CACHE_CONTROL",
          "public, max-age=31536000, immutable"
        ),
        removeCN: env.bool("AZURE_REMOVE_CN", false),
      },
    },
  },
});
