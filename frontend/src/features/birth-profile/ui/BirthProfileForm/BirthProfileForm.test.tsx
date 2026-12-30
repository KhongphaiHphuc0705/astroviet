import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { axe } from "vitest-axe";

import { createQueryClient } from "@shared/api/queryClient";
import { server } from "@test/msw-server";

import { mockSearchLocations } from "../../api/mocks/handlers";

import { BirthProfileForm } from "./BirthProfileForm";

describe("BirthProfileForm Integration", () => {
  let queryClient: ReturnType<typeof createQueryClient>;

  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    queryClient = createQueryClient();
    queryClient.setDefaultOptions({ queries: { retry: false } });
  });

  afterEach(() => {
    act(() => {
      vi.runOnlyPendingTimers();
    });
    vi.useRealTimers();
    queryClient.clear();
  });

  const renderComponent = (
    props: Partial<React.ComponentProps<typeof BirthProfileForm>> = {},
  ) => {
    const onSubmit = vi.fn();
    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <BirthProfileForm onSubmit={onSubmit} {...props} />
      </QueryClientProvider>,
    );
    return { onSubmit, container };
  };

  it("announces both steps, preserves unknown time on back and focuses errors in field order", async () => {
    const { container } = renderComponent();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    expect(screen.getByRole("status")).toHaveTextContent("Bước 1/2");
    expect(await axe(container)).toHaveNoViolations();
    await user.click(screen.getByText("Tiếp tục"));
    const name = screen.getByLabelText(/Họ và tên/);
    await waitFor(() => expect(name).toHaveFocus());
    await user.type(name, "Nguyễn Minh{Enter}");
    expect(await screen.findByText("Bước 2/2")).toBeVisible();
    await user.click(screen.getByText("Hoàn tất"));
    const date = screen.getByLabelText(/^Ngày sinh/);
    expect(date).toHaveFocus();
    await user.type(date, "1998-08-15");
    await user.click(screen.getByText("Hoàn tất"));
    expect(screen.getByLabelText(/^Giờ sinh/)).toHaveFocus();
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByText("Hoàn tất"));
    await waitFor(() => expect(screen.getByRole("combobox")).toHaveFocus());
    await user.click(screen.getByText("Quay lại"));
    await user.click(screen.getByText("Tiếp tục"));
    expect(screen.getByLabelText(/^Ngày sinh/)).toHaveValue("1998-08-15");
    expect(screen.getByLabelText(/^Giờ sinh/)).toHaveAccessibleDescription(
      /Chưa biết giờ sinh/,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("handles birth time toggle correctly (Case A and B)", async () => {
    const user = userEvent.setup();
    renderComponent();

    // Fill step 1 and go to step 2
    await user.type(screen.getByLabelText(/Họ và tên/i), "Test Profile");
    await user.click(screen.getByRole("button", { name: /Tiếp tục/i }));

    // Now on step 2
    expect(screen.getByText("Ngày sinh và Địa điểm")).toBeInTheDocument();

    const birthTimeInput = screen.getByLabelText(/^Giờ sinh/i);
    const checkbox = screen.getByLabelText(/Tôi biết rõ giờ sinh/i);

    // Initial state: true -> input is enabled
    expect(checkbox).toBeChecked();
    expect(birthTimeInput).not.toBeDisabled();

    await user.type(birthTimeInput, "1430");
    expect(birthTimeInput).toHaveValue("14:30");

    // Case A: Toggle OFF -> input becomes disabled and value is cleared
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
    expect(birthTimeInput).toBeDisabled();
    expect(birthTimeInput).toHaveValue("");

    // Case B: Toggle ON -> input becomes enabled and value remains empty (not fake 00:00)
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(birthTimeInput).not.toBeDisabled();
    expect(birthTimeInput).toHaveValue("");
  });

  it("clears selected location when birthDate is changed (OQ-2)", async () => {
    server.use(
      mockSearchLocations(async () => {
        return new Response(
          JSON.stringify([
            {
              placeName: "Ho Chi Minh City",
              latitude: 10,
              longitude: 106,
              historicalTimezoneId: "Asia/Ho_Chi_Minh",
            },
          ]),
          { status: 200 },
        );
      }),
    );

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderComponent();

    // Fill step 1 and go to step 2
    await user.type(screen.getByLabelText(/Họ và tên/i), "Test Profile");
    await user.click(screen.getByRole("button", { name: /Tiếp tục/i }));

    const birthDateInput = screen.getByLabelText(/^Ngày sinh/i);
    await user.type(birthDateInput, "1995-05-12");

    // Search for location
    const locationInput = screen.getByRole("combobox", { name: /Nơi sinh/i });
    await user.type(locationInput, "Hoc");

    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Select the location
    const option = await screen.findByText("Ho Chi Minh City");
    await user.click(option);

    // Verify location is selected (readonly view)
    expect(screen.getByText("Ho Chi Minh City")).toBeInTheDocument();
    expect(
      screen.queryByRole("combobox", { name: /Nơi sinh/i }),
    ).not.toBeInTheDocument();

    // Change the birthDate
    await user.clear(birthDateInput);
    await user.type(birthDateInput, "1996-01-01");

    // Verify location is cleared and input is back to combobox
    expect(screen.queryByText("Ho Chi Minh City")).not.toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /Nơi sinh/i }),
    ).toBeInTheDocument();
  });

  it("valid submit - correctly collects all fields", async () => {
    server.use(
      mockSearchLocations(async () => {
        return new Response(
          JSON.stringify([
            {
              placeName: "Da Nang",
              latitude: 16,
              longitude: 108,
              historicalTimezoneId: "Asia/Ho_Chi_Minh",
            },
          ]),
          { status: 200 },
        );
      }),
    );

    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { onSubmit } = renderComponent();

    // Step 1
    await user.type(screen.getByLabelText(/Họ và tên/i), "Valid Profile");
    await user.click(screen.getByRole("button", { name: /Tiếp tục/i }));

    // Step 2
    const birthDateInput = screen.getByLabelText(/^Ngày sinh/i);
    await user.type(birthDateInput, "2000-01-01");

    const birthTimeInput = screen.getByLabelText(/^Giờ sinh/i);
    await user.type(birthTimeInput, "1200");

    const locationInput = screen.getByRole("combobox", { name: /Nơi sinh/i });
    await user.type(locationInput, "Da Nang");

    act(() => {
      vi.advanceTimersByTime(300);
    });

    const option = await screen.findByText("Da Nang");
    await user.click(option);

    // Submit
    await user.click(screen.getByRole("button", { name: /Hoàn tất/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit.mock.calls[0]?.[0]).toEqual({
      label: "",
      fullName: "Valid Profile",
      birthDate: "2000-01-01",
      birthTime: "12:00:00",
      isBirthTimeKnown: true,
      birthLocation: {
        placeName: "Da Nang",
        latitude: 16,
        longitude: 108,
        historicalTimezoneId: "Asia/Ho_Chi_Minh",
      },
    });
  });

  it("displays field-level error messages for empty fields", async () => {
    const user = userEvent.setup();
    renderComponent();

    // Leave name empty, try to go next -> should show error
    await user.click(screen.getByRole("button", { name: /Tiếp tục/i }));
    expect(
      await screen.findByText("Vui lòng nhập họ và tên"),
    ).toBeInTheDocument();

    // Fix name to go to step 2
    await user.type(screen.getByLabelText(/Họ và tên/i), "Test Error");
    await user.click(screen.getByRole("button", { name: /Tiếp tục/i }));

    // Step 2: Leave everything empty and click Submit
    await user.click(screen.getByRole("button", { name: /Hoàn tất/i }));

    // Should show error for missing date
    expect(
      await screen.findByText("Ngày sinh không hợp lệ"),
    ).toBeInTheDocument();

    // Should show error for missing time because isBirthTimeKnown is true by default
    expect(screen.getByText("Vui lòng nhập giờ sinh")).toBeInTheDocument();

    // Should show error for missing location
    expect(screen.getByText("Vui lòng chọn nơi sinh")).toBeInTheDocument();
  });

  it("initializes form correctly in edit mode (with defaultValues)", async () => {
    const user = userEvent.setup();
    const defaultValues = {
      label: "Edit Profile",
      fullName: "Jane Doe",
      birthDate: "1995-12-15",
      birthTime: "08:15:00",
      isBirthTimeKnown: true,
      birthLocation: {
        placeName: "Hanoi",
        latitude: 21,
        longitude: 105,
        historicalTimezoneId: "Asia/Bangkok",
      },
    };

    renderComponent({ defaultValues });

    // Verify step 1 values
    expect(screen.queryByLabelText(/Tên hồ sơ/i)).not.toBeInTheDocument();
    expect(screen.getByLabelText(/Họ và tên/i)).toHaveValue("Jane Doe");

    // Click Next to go to Step 2
    await user.click(screen.getByRole("button", { name: /Tiếp tục/i }));

    // Verify step 2 values
    expect(screen.getByLabelText(/^Ngày sinh/i)).toHaveValue("1995-12-15");

    // Note: <input type="time" step="1"> may format the value based on browser/JSDOM,
    // but JSDOM respects the exact value we pass or sets it to standard format.
    expect(screen.getByLabelText(/^Giờ sinh/i)).toHaveValue("08:15");
    expect(screen.getByLabelText(/Tôi biết rõ giờ sinh/i)).toBeChecked();

    // Verify Location displays in readonly mode
    expect(await screen.findByText("Hanoi")).toBeInTheDocument();
    expect(
      screen.queryByRole("combobox", { name: /Nơi sinh/i }),
    ).not.toBeInTheDocument();
  });
  it("retains input values when clicking Back from step 2 to step 1", async () => {
    const user = userEvent.setup();
    renderComponent();

    // Fill step 1
    const nameInput = screen.getByLabelText(/Họ và tên/i);
    await user.type(nameInput, "John Doe");

    // Click Next
    await user.click(screen.getByRole("button", { name: /Tiếp tục/i }));

    // Verify we are on Step 2
    expect(screen.getByText("Ngày sinh và Địa điểm")).toBeInTheDocument();

    // Click Back
    await user.click(screen.getByRole("button", { name: /Quay lại/i }));

    // Verify we are back on Step 1 and the value is retained
    expect(screen.getByText("Thông tin cơ bản")).toBeInTheDocument();
    expect(screen.getByLabelText(/Họ và tên/i)).toHaveValue("John Doe");
  });
});
