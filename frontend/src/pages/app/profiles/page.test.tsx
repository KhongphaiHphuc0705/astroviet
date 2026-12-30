import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import {
  mockBirthProfile,
  mockDeleteBirthProfile,
  mockListBirthProfiles,
} from "@features/birth-profile/api/mocks/handlers";
import { server } from "@test/msw-server";
import { renderWithProviders } from "@test/render";

import BirthProfilesPage from "./page";

describe("BirthProfilesPage", () => {
  it("renders loading state initially", () => {
    // Delay the response so we can see the skeleton
    server.use(
      mockListBirthProfiles(async () => {
        return new Promise(() => {}); // never resolves to keep it loading
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    expect(screen.getByText("Hồ sơ sinh của tôi")).toBeInTheDocument();
    const loading = screen.getByRole("status");
    expect(loading).toHaveAttribute("aria-busy", "true");
    expect(
      loading.querySelectorAll(':scope > [aria-hidden="true"]'),
    ).toHaveLength(6);
  });

  it.each([1, 6, 10])(
    "keeps all %i profiles and action targets in order",
    async (count) => {
      const items = Array.from({ length: count }, (_, i) =>
        mockBirthProfile({
          id: String(i),
          label: "Hồ sơ " + i,
          fullName:
            i === 0 ? null : "Nguyễn Thị Ánh Nguyệt ".repeat(3).trim() + i,
          placeName: "Thành phố Hồ Chí Minh, Việt Nam".repeat(3),
          isBirthTimeKnown: i !== 0,
          birthTime: i === 1 ? null : "14:30:00",
        }),
      );
      server.use(
        mockListBirthProfiles(() =>
          HttpResponse.json({ items, total: count, page: 1, pageSize: 10 }),
        ),
      );
      renderWithProviders(<BirthProfilesPage />);
      const rows = await screen.findAllByRole("listitem");
      expect(rows).toHaveLength(count);
      expect(screen.queryByText("Trang sau")).toBeNull();
      const user = userEvent.setup();
      screen.getByRole("link", { name: "Tạo hồ sơ mới" }).focus();
      for (const [i, row] of rows.entries()) {
        const profile = items[i]!;
        const name = profile.fullName ?? profile.label;
        expect(
          within(row).getByRole("heading", { name, level: 2 }),
        ).toBeVisible();
        expect(row).toHaveTextContent(profile.placeName);
        expect(row.textContent?.includes("14:30")).toBe(i > 1);
        for (const action of [
          "Tính lá số cho hồ sơ ",
          "Sửa hồ sơ ",
          "Xóa hồ sơ ",
        ]) {
          await user.tab();
          expect(document.activeElement).toHaveAccessibleName(action + name);
        }
      }
    },
  );

  it("renders error state when fetch fails", async () => {
    server.use(
      mockListBirthProfiles(() => {
        return new HttpResponse(null, { status: 500 });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    expect(
      await screen.findByText("Không thể tải danh sách hồ sơ"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Đã có lỗi xảy ra khi kết nối tới máy chủ. Vui lòng thử lại sau.",
      ),
    ).toBeInTheDocument();
  });

  it("renders empty state if no profiles", async () => {
    server.use(
      mockListBirthProfiles(() =>
        HttpResponse.json({ items: [], total: 0, page: 1, pageSize: 20 }),
      ),
    );

    renderWithProviders(<BirthProfilesPage />);

    expect(
      await screen.findByText("Bạn chưa có hồ sơ sinh nào"),
    ).toBeInTheDocument();

    const createLink = screen.getByRole("link", { name: "Tạo hồ sơ mới" });
    expect(createLink).toBeInTheDocument();
    expect(createLink).toHaveAttribute("href", "/app/profiles/new");
  });

  it("renders list of profiles and handles pagination", async () => {
    const profile1 = mockBirthProfile({
      id: "1",
      fullName: "Profile 1",
      birthDate: "1990-01-01",
    });
    const profile2 = mockBirthProfile({
      id: "2",
      fullName: "Profile 2",
      birthDate: "1990-01-02",
    });

    server.use(
      mockListBirthProfiles(({ request }) => {
        const url = new URL(request.url);
        if (url.searchParams.get("page") === "2") {
          return HttpResponse.json({
            items: [profile2],
            total: 11,
            page: 2,
            pageSize: 10,
          });
        }
        return HttpResponse.json({
          items: [profile1],
          total: 11,
          page: 1,
          pageSize: 10,
        });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    // Page 1
    expect(await screen.findByText("Profile 1")).toBeInTheDocument();
    expect(screen.queryByText("Profile 2")).not.toBeInTheDocument();

    const editLink = screen.getByRole("link", { name: "Sửa hồ sơ Profile 1" });
    expect(editLink).toHaveAttribute("href", "/app/profiles/1/edit");

    const nextBtn = screen.getByRole("button", { name: "Trang sau" });
    const prevBtn = screen.getByRole("button", { name: "Trang trước" });

    expect(prevBtn).toBeDisabled();
    expect(nextBtn).not.toBeDisabled();

    // Go to page 2
    const user = userEvent.setup();
    await user.click(nextBtn);

    expect(await screen.findByText("Profile 2")).toBeInTheDocument();
    expect(screen.getByText("Trang 2")).toBeInTheDocument();

    // Re-query buttons since they were unmounted during loading
    const newPrevBtn = screen.getByRole("button", { name: "Trang trước" });
    const newNextBtn = screen.getByRole("button", { name: "Trang sau" });

    expect(newPrevBtn).not.toBeDisabled();
    expect(newNextBtn).toBeDisabled(); // 2 * 10 >= 11
  });

  it("handles deletion flow correctly and shows label in modal", async () => {
    const profile = mockBirthProfile({ id: "1", fullName: "To Be Deleted" });
    let deleteCalled = false;

    server.use(
      mockListBirthProfiles(() => {
        if (deleteCalled) {
          return HttpResponse.json({
            items: [],
            total: 0,
            page: 1,
            pageSize: 20,
          });
        }
        return HttpResponse.json({
          items: [profile],
          total: 1,
          page: 1,
          pageSize: 20,
        });
      }),
      mockDeleteBirthProfile(() => {
        deleteCalled = true;
        return new HttpResponse(null, { status: 204 });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    expect(await screen.findByText("To Be Deleted")).toBeInTheDocument();

    const user = userEvent.setup();

    // Click Delete on card
    const deleteBtn = screen.getByRole("button", {
      name: "Xóa hồ sơ To Be Deleted",
    });
    await user.click(deleteBtn);

    // Modal appears, check wording with label
    const modalHeading = await screen.findByRole("heading", {
      name: "Xóa hồ sơ",
    });
    expect(modalHeading).toBeInTheDocument();

    // Check if the label is highlighted in strong tag
    const highlight = screen.getByText("To Be Deleted", { selector: "strong" });
    expect(highlight).toBeInTheDocument();

    // Click Confirm Delete inside Modal
    const confirmBtns = screen.getAllByRole("button", { name: "Xóa" });
    const confirmBtn = confirmBtns.find(
      (btn) => btn.getAttribute("aria-label") === null,
    ) as HTMLElement;
    await user.click(confirmBtn);

    await waitFor(() => {
      expect(screen.queryByText("To Be Deleted")).not.toBeInTheDocument();
    });

    expect(screen.getByText("Bạn chưa có hồ sơ sinh nào")).toBeInTheDocument();
  });

  it("handles deletion cancellation", async () => {
    const profile = mockBirthProfile({ id: "1", fullName: "To Keep" });

    server.use(
      mockListBirthProfiles(() => {
        return HttpResponse.json({
          items: [profile],
          total: 1,
          page: 1,
          pageSize: 20,
        });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    expect(await screen.findByText("To Keep")).toBeInTheDocument();

    const user = userEvent.setup();
    const deleteBtn = screen.getByRole("button", {
      name: "Xóa hồ sơ To Keep",
    });
    await user.click(deleteBtn);

    // Modal appears
    const modalHeading = await screen.findByRole("heading", {
      name: "Xóa hồ sơ",
    });
    expect(modalHeading).toBeInTheDocument();

    // Click Cancel
    const cancelBtn = screen.getByRole("button", { name: "Hủy" });
    await user.click(cancelBtn);

    // Modal closes
    await waitFor(() => {
      expect(
        screen.queryByRole("heading", { name: "Xóa hồ sơ" }),
      ).not.toBeInTheDocument();
    });

    // Profile still there
    expect(screen.getByText("To Keep")).toBeInTheDocument();
  });

  it("prevents duplicate delete but preserves Escape while pending", async () => {
    const user = userEvent.setup();
    const profile = mockBirthProfile({ id: "p1", fullName: "Mẫu" });
    let calls = 0;
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    server.use(
      mockListBirthProfiles(() =>
        HttpResponse.json({
          items: [profile],
          total: 1,
          page: 1,
          pageSize: 10,
        }),
      ),
      mockDeleteBirthProfile(async () => {
        calls++;
        await pending;
        return new HttpResponse(null, { status: 500 });
      }),
    );
    renderWithProviders(<BirthProfilesPage />);
    const trigger = await screen.findByRole("button", {
      name: "Xóa hồ sơ Mẫu",
    });
    await user.click(trigger);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Hủy" })).toHaveFocus(),
    );
    const confirm = within(screen.getByRole("dialog")).getByRole("button", {
      name: "Xóa",
    });
    await user.dblClick(confirm);
    expect(confirm).toBeDisabled();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toBeDisabled();
    release();
    await waitFor(() => expect(trigger).toBeEnabled());
    expect(calls).toBe(1);
  });

  it("handles deletion failure", async () => {
    const profile = mockBirthProfile({ id: "1", fullName: "Fail Delete" });

    server.use(
      mockListBirthProfiles(() => {
        return HttpResponse.json({
          items: [profile],
          total: 1,
          page: 1,
          pageSize: 20,
        });
      }),
      mockDeleteBirthProfile(() => {
        return new HttpResponse(null, { status: 500 });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    expect(await screen.findByText("Fail Delete")).toBeInTheDocument();

    const user = userEvent.setup();
    const deleteBtn = screen.getByRole("button", {
      name: "Xóa hồ sơ Fail Delete",
    });
    await user.click(deleteBtn);

    // Wait for the Modal to appear first before finding the confirm button
    const modalHeading = await screen.findByRole("heading", {
      name: "Xóa hồ sơ",
    });
    expect(modalHeading).toBeInTheDocument();

    const confirmBtns = await screen.findAllByRole("button", { name: "Xóa" });
    const confirmBtn = confirmBtns.find(
      (btn) => btn.getAttribute("aria-label") === null,
    ) as HTMLElement;

    await user.click(confirmBtn);

    // Wait for the error alert
    expect(await screen.findByText("Lỗi xóa hồ sơ")).toBeInTheDocument();
    expect(
      screen.getByText("Không thể xóa hồ sơ lúc này. Vui lòng thử lại."),
    ).toBeInTheDocument();
  });

  it("automatically retreats to previous page if last item on current page is deleted", async () => {
    const profile = mockBirthProfile({ id: "21", fullName: "Page 2 Item" });
    let deleteCalled = false;

    server.use(
      mockListBirthProfiles(({ request }) => {
        const url = new URL(request.url);
        const page = url.searchParams.get("page");

        if (page === "1") {
          return HttpResponse.json({
            // Mocking page 1 items with unique ids to avoid React key warning
            items: Array.from({ length: 10 }).map((_, i) =>
              mockBirthProfile({ id: `other-${i}`, fullName: `Other ${i}` }),
            ),
            total: deleteCalled ? 10 : 11,
            page: 1,
            pageSize: 10,
          });
        }
        if (page === "2") {
          if (deleteCalled) {
            // Should not be called really since we auto-retreat, but just in case
            return HttpResponse.json({
              items: [],
              total: 10,
              page: 2,
              pageSize: 10,
            });
          }
          return HttpResponse.json({
            items: [profile], // Only 1 item on page 2
            total: 11,
            page: 2,
            pageSize: 10,
          });
        }
        return new HttpResponse(null, { status: 404 });
      }),
      mockDeleteBirthProfile(() => {
        deleteCalled = true;
        return new HttpResponse(null, { status: 204 });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    // First we are on page 1
    await screen.findAllByText("Other 0");

    const nextBtn = screen.getByRole("button", { name: "Trang sau" });
    const user = userEvent.setup();
    await user.click(nextBtn);

    // Now on page 2
    expect(await screen.findByText("Page 2 Item")).toBeInTheDocument();
    expect(screen.getByText("Trang 2")).toBeInTheDocument();

    // Delete the only item on page 2
    const deleteBtn = screen.getByRole("button", {
      name: "Xóa hồ sơ Page 2 Item",
    });
    await user.click(deleteBtn);

    // Modal appears
    const modalHeading = await screen.findByRole("heading", {
      name: "Xóa hồ sơ",
    });
    expect(modalHeading).toBeInTheDocument();

    const confirmBtns = await screen.findAllByRole("button", { name: "Xóa" });
    const confirmBtn = confirmBtns.find(
      (btn) => btn.getAttribute("aria-label") === null,
    ) as HTMLElement;
    await user.click(confirmBtn);

    // It should automatically retreat to page 1
    // Meaning we will see "Other 0" items again
    expect(await screen.findByText("Other 0")).toBeInTheDocument();

    // Since total is now 20, pagination controls should be hidden
    expect(screen.queryByText("Trang 1")).not.toBeInTheDocument();

    // Page 2 item should be gone
    expect(screen.queryByText("Page 2 Item")).not.toBeInTheDocument();
  });
  it("navigates to previous page when clicking Prev", async () => {
    const profile1 = mockBirthProfile({ id: "1", fullName: "Profile 1" });
    const profile2 = mockBirthProfile({ id: "2", fullName: "Profile 2" });

    server.use(
      mockListBirthProfiles(({ request }) => {
        const url = new URL(request.url);
        if (url.searchParams.get("page") === "2") {
          return HttpResponse.json({
            items: [profile2],
            total: 11,
            page: 2,
            pageSize: 10,
          });
        }
        return HttpResponse.json({
          items: [profile1],
          total: 11,
          page: 1,
          pageSize: 10,
        });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    // Go to page 2 first
    const nextBtn = await screen.findByRole("button", { name: "Trang sau" });
    const user = userEvent.setup();
    await user.click(nextBtn);

    expect(await screen.findByText("Profile 2")).toBeInTheDocument();

    // Now click Prev
    const prevBtn = screen.getByRole("button", { name: "Trang trước" });
    await user.click(prevBtn);

    // Verify back to page 1
    expect(await screen.findByText("Profile 1")).toBeInTheDocument();
    expect(screen.queryByText("Profile 2")).not.toBeInTheDocument();
  });

  it("calls refetch when clicking Retry on list error", async () => {
    let callCount = 0;
    server.use(
      mockListBirthProfiles(() => {
        callCount++;
        if (callCount === 1) {
          return new HttpResponse(null, { status: 500 });
        }
        return HttpResponse.json({
          items: [mockBirthProfile({ id: "1", fullName: "Success Profile" })],
          total: 1,
          page: 1,
          pageSize: 20,
        });
      }),
    );

    renderWithProviders(<BirthProfilesPage />);

    // First time should fail
    expect(
      await screen.findByText("Không thể tải danh sách hồ sơ"),
    ).toBeInTheDocument();

    // Click retry
    const retryBtn = screen.getByRole("button", { name: "Thử lại" });
    const user = userEvent.setup();
    await user.click(retryBtn);

    // Should fetch successfully
    expect(await screen.findByText("Success Profile")).toBeInTheDocument();
  });

  it("navigates to new profile page when clicking Create in empty state", async () => {
    server.use(
      mockListBirthProfiles(() =>
        HttpResponse.json({ items: [], total: 0, page: 1, pageSize: 20 }),
      ),
    );

    renderWithProviders(
      <Routes>
        <Route path="*" element={<BirthProfilesPage />} />
        <Route
          path="/app/profiles/new"
          element={<div data-testid="new-profile-page">New Profile</div>}
        />
      </Routes>,
    );

    expect(
      await screen.findByText("Bạn chưa có hồ sơ sinh nào"),
    ).toBeInTheDocument();

    // The EmptyState component has a button to create a new profile.
    // It is a button element, distinct from the header link.
    const createBtn = screen.getByRole("button", { name: "Tạo hồ sơ mới" });
    const user = userEvent.setup();
    await user.click(createBtn);

    expect(await screen.findByTestId("new-profile-page")).toBeInTheDocument();
  });

  describe("Group P: Calculate Chart Action Integration (F4-M3.2)", () => {
    it("P1: renders 'Tính lá số' button on each profile card", async () => {
      const profile1 = mockBirthProfile({ id: "1", fullName: "Profile 1" });
      const profile2 = mockBirthProfile({ id: "2", fullName: "Profile 2" });

      server.use(
        mockListBirthProfiles(() =>
          HttpResponse.json({
            items: [profile1, profile2],
            total: 2,
            page: 1,
            pageSize: 10,
          }),
        ),
      );

      renderWithProviders(<BirthProfilesPage />);

      expect(
        await screen.findByRole("button", {
          name: "Tính lá số cho hồ sơ Profile 1",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", {
          name: "Tính lá số cho hồ sơ Profile 2",
        }),
      ).toBeInTheDocument();
    });

    it("P2: opens CalculateChartDialog with correct profile name when clicked", async () => {
      const profile = mockBirthProfile({
        id: "1",
        fullName: "Nguyễn Văn A",
      });

      server.use(
        mockListBirthProfiles(() =>
          HttpResponse.json({
            items: [profile],
            total: 1,
            page: 1,
            pageSize: 10,
          }),
        ),
      );

      renderWithProviders(<BirthProfilesPage />);

      const user = userEvent.setup();
      const calcBtn = await screen.findByRole("button", {
        name: "Tính lá số cho hồ sơ Nguyễn Văn A",
      });
      await user.click(calcBtn);

      expect(
        await screen.findByRole("heading", { name: "Tính lá số" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          /Chọn hệ nhà để tính lá số cho hồ sơ “Nguyễn Văn A”\./,
        ),
      ).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: /Placidus/ })).toBeChecked();
    });

    it("P3: displays unknown time notice in dialog when profile has isBirthTimeKnown: false", async () => {
      const profile = mockBirthProfile({
        id: "1",
        fullName: "Không Rõ Giờ",
        isBirthTimeKnown: false,
        birthTime: null,
      });

      server.use(
        mockListBirthProfiles(() =>
          HttpResponse.json({
            items: [profile],
            total: 1,
            page: 1,
            pageSize: 10,
          }),
        ),
      );

      renderWithProviders(<BirthProfilesPage />);

      const user = userEvent.setup();
      const calcBtn = await screen.findByRole("button", {
        name: "Tính lá số cho hồ sơ Không Rõ Giờ",
      });
      await user.click(calcBtn);

      expect(
        await screen.findByRole("heading", { name: "Tính lá số" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Hồ sơ này chưa có giờ sinh"),
      ).toBeInTheDocument();
    });

    it("P4: preserves existing 'Sửa' and 'Xóa' actions functionality alongside new button", async () => {
      const profile = mockBirthProfile({ id: "1", fullName: "Hồ Sơ Cũ" });

      server.use(
        mockListBirthProfiles(() =>
          HttpResponse.json({
            items: [profile],
            total: 1,
            page: 1,
            pageSize: 10,
          }),
        ),
      );

      renderWithProviders(<BirthProfilesPage />);

      expect(
        await screen.findByRole("button", {
          name: "Tính lá số cho hồ sơ Hồ Sơ Cũ",
        }),
      ).toBeInTheDocument();

      const editLink = screen.getByRole("link", {
        name: "Sửa hồ sơ Hồ Sơ Cũ",
      });
      expect(editLink).toHaveAttribute("href", "/app/profiles/1/edit");

      const deleteBtn = screen.getByRole("button", {
        name: "Xóa hồ sơ Hồ Sơ Cũ",
      });
      const user = userEvent.setup();
      await user.click(deleteBtn);

      expect(
        await screen.findByRole("heading", { name: "Xóa hồ sơ" }),
      ).toBeInTheDocument();
    });

    it("P5: closes dialog on Cancel and resets to Placidus upon reopening", async () => {
      const profile = mockBirthProfile({ id: "1", fullName: "Profile Reset" });

      server.use(
        mockListBirthProfiles(() =>
          HttpResponse.json({
            items: [profile],
            total: 1,
            page: 1,
            pageSize: 10,
          }),
        ),
      );

      renderWithProviders(<BirthProfilesPage />);

      const user = userEvent.setup();
      const calcBtn = await screen.findByRole("button", {
        name: "Tính lá số cho hồ sơ Profile Reset",
      });
      await user.click(calcBtn);

      // Select Whole Sign
      const wholeSignRadio = await screen.findByRole("radio", {
        name: /Whole Sign/,
      });
      await user.click(wholeSignRadio);
      expect(wholeSignRadio).toBeChecked();

      // Click Cancel
      const cancelBtn = screen.getByRole("button", { name: "Hủy" });
      await user.click(cancelBtn);

      await waitFor(() => {
        expect(
          screen.queryByRole("heading", { name: "Tính lá số" }),
        ).not.toBeInTheDocument();
      });

      // Reopen dialog
      await user.click(calcBtn);

      expect(
        await screen.findByRole("heading", { name: "Tính lá số" }),
      ).toBeInTheDocument();
      // Should reset to Placidus
      expect(screen.getByRole("radio", { name: /Placidus/ })).toBeChecked();
      expect(
        screen.getByRole("radio", { name: /Whole Sign/ }),
      ).not.toBeChecked();
    });
  });
});
