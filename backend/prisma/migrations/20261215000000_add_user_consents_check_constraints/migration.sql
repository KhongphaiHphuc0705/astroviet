ALTER TABLE "identity"."user_consents"
    ADD CONSTRAINT "user_consents_purpose_check"
        CHECK ("purpose" IN ('terms', 'birth_data')),
    ADD CONSTRAINT "user_consents_action_check"
        CHECK ("action" IN ('accepted', 'granted', 'withdrawn')),
    ADD CONSTRAINT "user_consents_purpose_action_check"
        CHECK (
            ("purpose" = 'terms' AND "action" IN ('accepted', 'withdrawn'))
            OR ("purpose" = 'birth_data' AND "action" IN ('granted', 'withdrawn'))
        ),
    ADD CONSTRAINT "user_consents_policy_version_nonempty_check"
        CHECK (btrim("policy_version") <> '');
