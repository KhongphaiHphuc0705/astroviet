import { env } from "./env";

export const registrationConsentPreview =
  env.VITE_REGISTRATION_CONSENT_PREVIEW === "true";

export const registrationDraftVersion = "2026-12-14-draft";
