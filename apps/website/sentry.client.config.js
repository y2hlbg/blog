import * as Sentry from "@sentry/astro";

Sentry.init({
  dsn: "https://bced26e5bf37c603b7dc3a95ef21f290@o196604.ingest.us.sentry.io/4509858305409024",
  // Adds request headers and IP for users, for more info visit:
  // https://docs.sentry.io/platforms/javascript/guides/astro/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
});
