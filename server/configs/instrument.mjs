import * as Sentry from "@sentry/node"


Sentry.init({
  dsn: "https://dc32a7413dc3d9c09da66038ed0c7fe5@o4510906039402496.ingest.us.sentry.io/4510906048118784",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});