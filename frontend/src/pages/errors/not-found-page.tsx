import { ViewportCornerArcs } from "@shared/ui/ViewportCornerArcs";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-12 text-center sm:px-6">
      <ViewportCornerArcs animated={false} belowHeader={false} />
      <div className="relative z-[1] flex max-w-[48ch] flex-col items-center">
        <h1 className="font-display text-[3rem] leading-[3.5rem] font-bold text-primary md:text-[4.5rem] md:leading-[5rem]">
          404
        </h1>
        <p className="mt-4 font-ui text-[1.125rem] leading-[1.6875rem] text-secondary md:text-[1.25rem] md:leading-[1.875rem]">
          Không tìm thấy trang bạn yêu cầu.
        </p>
      </div>
    </main>
  );
}
