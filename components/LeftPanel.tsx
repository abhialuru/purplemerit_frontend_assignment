import {
  BookOpen,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  Handshake,
  Home,
  Images,
  MessageCircleMore,
  WalletMinimal,
  Zap,
} from "lucide-react";

function LeftPanel() {
  return (
    <section className="w-[20%] h-screen p-6 text-[#353241] bg-[#F5F6F9] border-r border-[#F0EEEB] flex flex-col gap-5 overflow-scroll">
      <div className="flex gap-2 items-center">
        <div className="size-6 rounded-md bg-zinc-950" />
        <p className="font-semibold">Creators.app</p>
      </div>
      <p className="text-xs text-[#6C6C77]">YOUR WEBSITE</p>
      <div className="p-3 rounded-lg border border-[#E2E0E6] bg-white flex justify-between items-center">
        <div className="flex gap-2 justify-center items-center">
          <div className="bg-[#2B2B2B] rounded-full text-white p-1.5 text-[10px]">
            AK
          </div>

          <p className="text-sm">creators.app/aanya</p>
        </div>
        <ChevronRight className="size-4 stroke-1" />
      </div>
      <div className="flex flex-col">
        <p className="text-[#6C6C77] text-xs mb-1">OVERVIEW</p>
        <div className="flex gap-2 items-center pr-3 py-3">
          <Home className="size-4" />
          <p>Home</p>
        </div>
        <div className="flex gap-2 items-center p-3 bg-white border border-[#E2E0E6] rounded-lg -ml-3">
          <CalendarDays className="size-4" />
          <p>Bookings</p>
        </div>
        <div className="flex gap-2 items-center pr-3 py-3">
          <MessageCircleMore className="size-4" />
          <p>Messages</p>
        </div>
        <div className="flex gap-2 items-center pr-3 py-3">
          <ChartNoAxesColumnIncreasing className="size-4" />
          <p>Analytics</p>
        </div>
      </div>
      <div className="w-full flex flex-col">
        <p className="text-[#6C6C77] text-xs mb-1">MAIN</p>
        <div className="w-full flex gap-2 justify-between items-center pr-3 py-3">
          <div className="flex gap-2 items-center">
            <Handshake className="size-4" />
            <p>Brands & Work</p>
          </div>
          <p className="bg-[#E5484D] text-white text-xs size-4 flex justify-center items-center rounded-full">
            3
          </p>
        </div>
        <div className="flex gap-2 items-center pr-3 py-3">
          <Handshake className="size-4" />
          <p>DM Automation</p>
        </div>

        <div className="flex gap-2 items-center pr-3 py-3">
          <Images className="size-4" />
          <p>Scheduling Posts</p>
        </div>
      </div>
      <div className="flex flex-col">
        <p className="text-[#6C6C77] text-xs mb-1">MORE</p>
        <div className="flex gap-2 items-center pr-3 py-3">
          <WalletMinimal className="size-4" />
          <p>Wallet & Earnings</p>
        </div>
        <div className="flex gap-2 items-center pr-3 py-3">
          <WalletMinimal className="size-4" />
          <p>Learn & Earn</p>
        </div>
      </div>
    </section>
  );
}

export default LeftPanel;
