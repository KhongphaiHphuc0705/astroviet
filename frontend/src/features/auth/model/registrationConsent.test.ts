import { expect, it, vi } from "vitest";

import { registerSchema } from "./schema";

vi.mock("@shared/config/registrationPolicy", () => ({
  registrationConsentPreview: true,
}));

it("blocks preview registration until both separate choices are affirmative", () => {
  const fields = {
    email: "demo@example.test",
    password: "Password123!",
    confirmPassword: "Password123!",
  };
  const result = registerSchema.safeParse({
    ...fields,
    termsAccepted: false,
    birthDataConsent: false,
  });
  expect(result.error?.issues.map((issue) => issue.path[0])).toEqual([
    "termsAccepted",
    "birthDataConsent",
  ]);
  expect(
    registerSchema.safeParse({ ...fields, termsAccepted: true }).success,
  ).toBe(false);
  expect(
    registerSchema.safeParse({
      ...fields,
      termsAccepted: true,
      birthDataConsent: true,
    }).success,
  ).toBe(true);
});
