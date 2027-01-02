import { useState } from "react";

import { useZodForm } from "@shared/hooks/useZodForm";
import {
  getInputFieldProps,
  getCheckboxFieldProps,
} from "@shared/lib/formFields";
import { Button } from "@shared/ui/Button";
import { Checkbox } from "@shared/ui/Checkbox";
import { Input } from "@shared/ui/Input";

import styles from "./BirthProfileForm.module.css";
import { LocationSearchField } from "./LocationSearchField";
import { birthProfileFormSchema } from "./schema";
import type { BirthProfileFormValues } from "./types";

interface BirthProfileFormProps {
  defaultValues?: Partial<BirthProfileFormValues>;
  onSubmit: (values: BirthProfileFormValues) => void;
  isLoading?: boolean;
}

export function BirthProfileForm({
  defaultValues,
  onSubmit,
  isLoading,
}: BirthProfileFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  // Separate display state for the HH:mm mask so partial input (1-3 digits)
  // is preserved across re-renders without writing an invalid value into RHF.
  const [birthTimeDisplay, setBirthTimeDisplay] = useState<string>(
    () => defaultValues?.birthTime?.slice(0, 5) ?? "",
  );

  const form = useZodForm<BirthProfileFormValues>(birthProfileFormSchema, {
    shouldFocusError: false,
    defaultValues: defaultValues ?? {
      label: "",
      fullName: "",
      birthDate: "",
      birthTime: null,
      isBirthTimeKnown: true,
      birthLocation: null,
    },
  });

  const { watch, setValue, control, handleSubmit } = form;

  const isBirthTimeKnown = watch("isBirthTimeKnown");
  const birthDate = watch("birthDate");

  const onNext = async () => {
    const valid = await form.trigger("fullName", { shouldFocus: true });
    if (valid) {
      setStep(2);
    }
  };

  const onBack = () => {
    setStep(1);
  };

  // Case A/B implementation for BirthTime toggle
  const checkboxProps = getCheckboxFieldProps("isBirthTimeKnown", form);

  return (
    <form
      onSubmit={(event) => {
        if (step === 1) {
          event.preventDefault();
          void onNext();
          return;
        }
        if (isLoading) {
          event.preventDefault();
          return;
        }
        const formElement = event.currentTarget;
        void handleSubmit(onSubmit, (errors) => {
          if (errors.birthDate) form.setFocus("birthDate");
          else if (errors.birthTime)
            formElement
              .querySelector<HTMLInputElement>("#birthTime-input")
              ?.focus();
          else if (errors.birthLocation) form.setFocus("birthLocation");
        })(event);
      }}
      aria-busy={isLoading}
      className={styles.form}
    >
      <p className="text-body-sm text-secondary">
        Chỉ tạo hồ sơ sinh cho chính bạn.
      </p>
      <div
        className="flex items-center gap-4 text-body-md font-medium text-secondary"
        role="status"
      >
        Bước {step}/2
        <div aria-hidden="true" className="flex flex-1 gap-2">
          <span className="h-1 flex-1 rounded-full bg-accent-action" />
          <span
            className={`h-1 flex-1 rounded-full ${step === 2 ? "bg-accent-action" : "bg-subtle"}`}
          />
        </div>
      </div>
      {step === 1 && (
        <fieldset className="flex min-w-0 flex-col gap-5">
          <legend className="mb-4 font-display text-heading-md font-semibold">
            Thông tin cơ bản
          </legend>

          <Input
            label="Họ và tên *"
            placeholder="Nhập họ và tên đầy đủ"
            {...getInputFieldProps("fullName", form)}
          />

          <div className="mt-4 flex justify-end gap-3">
            <Button
              type="submit"
              variant="primary"
              className="w-full sm:w-auto"
            >
              Tiếp tục
            </Button>
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="flex min-w-0 flex-col gap-5">
          <legend className="mb-4 font-display text-heading-md font-semibold">
            Ngày sinh và Địa điểm
          </legend>

          <Input
            label="Ngày sinh *"
            type="date"
            {...getInputFieldProps("birthDate", form, {
              onChange: () => {
                // Clear location when date changes
                setValue("birthLocation", null, { shouldValidate: true });
              },
            })}
          />

          <div className="grid items-start gap-3 sm:grid-cols-2 sm:gap-6">
            <Input
              label={isBirthTimeKnown ? "Giờ sinh *" : "Giờ sinh"}
              id="birthTime-input"
              helperText={
                !isBirthTimeKnown
                  ? "Chưa biết giờ sinh nên không cần nhập giờ."
                  : undefined
              }
              error={form.formState.errors.birthTime?.message}

              type="text"
              inputMode="numeric"
              maxLength={5}
              placeholder="VD: 14:30"
              disabled={!isBirthTimeKnown}
              value={birthTimeDisplay}
              onChange={(e) => {
                // Strip non-digits, keep max 4 digits, then insert colon after pos 2
                const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
                const display =
                  digits.length >= 3
                    ? `${digits.slice(0, 2)}:${digits.slice(2)}`
                    : digits;
                setBirthTimeDisplay(display);
                // Write HH:mm:00 into RHF only when input is complete (4 digits)
                const rhfValue =
                  digits.length === 4
                    ? `${digits.slice(0, 2)}:${digits.slice(2)}:00`
                    : null;
                setValue("birthTime", rhfValue, {
                  shouldValidate: digits.length === 4,
                });
              }}
            />
            <div className="flex min-h-hit-area items-center gap-3 pl-3 sm:mt-6">
              <Checkbox
                id="isBirthTimeKnown-checkbox"
                checked={isBirthTimeKnown}
                {...checkboxProps}
                onChange={(e) => {
                  checkboxProps.onChange(e);
                  // Case A: toggle OFF -> clear birth time
                  if (!e.target.checked) {
                    setValue("birthTime", null, { shouldValidate: true });
                    setBirthTimeDisplay("");
                  }
                }}
              />
              <label
                htmlFor="isBirthTimeKnown-checkbox"
                className="cursor-pointer text-body-sm leading-none font-medium"
              >
                Tôi biết rõ giờ sinh của mình
              </label>
            </div>
          </div>

          <LocationSearchField control={control} birthDate={birthDate || ""} />

          <div className="mt-1 flex flex-col gap-3 border-t border-subtle pt-5 sm:flex-row sm:justify-between">
            <Button
              type="button"
              disabled={isLoading}
              onClick={onBack}
              variant="secondary"
            >
              Quay lại
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading}
              isLoading={isLoading}
            >
              Hoàn tất
            </Button>
          </div>
        </fieldset>
      )}
    </form>
  );
}
