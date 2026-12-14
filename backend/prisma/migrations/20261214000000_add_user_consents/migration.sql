CREATE TABLE "identity"."user_consents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "purpose" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "policy_version" TEXT NOT NULL,
    "recorded_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "user_consents_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "user_consents_user_id_fkey" FOREIGN KEY ("user_id")
        REFERENCES "identity"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "user_consents_user_id_purpose_recorded_at_idx"
    ON "identity"."user_consents"("user_id", "purpose", "recorded_at");
