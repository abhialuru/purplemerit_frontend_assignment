import { Monitor } from "lucide-react";

export default function DesktopOnlyNotice() {
  return (
    <div className="lg:hidden min-h-screen flex flex-col items-center justify-center gap-4 p-8 text-center bg-white">
      <div className="size-14 rounded-full bg-[#F3F2F0] flex items-center justify-center">
        <Monitor className="size-6 text-[#18171D] stroke-[1.5]" />
      </div>

      <h1 className="text-xl font-semibold text-[#18171D]">
        Please open on a laptop or desktop
      </h1>

      <p className="max-w-xs text-sm text-[#5F5F69]">
        Creator&apos;s app is designed for larger screens. Open this page on a
        laptop or desktop to continue.
      </p>
    </div>
  );
}
