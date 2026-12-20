"use client";
import {
  ArrowUpRight,
  Link as LinkIcon,
  ChevronRight,
  Image as ImageIcon,
  PanelTop,
  Pin,
  Send,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface UserWebsiteProps {
  username: string;
}

function UserWebsite({ username }: UserWebsiteProps) {
  const router = useRouter();

  const navigateDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <section className="w-full text-[#353241] flex flex-col gap-6  p-6">
      <Link
        className="text-sm flex items-center gap-2 fixed top-5 right-5 hover:text-blue-500 hover:underline"
        href="/dashboard"
      >
        <span>Go to Dashboard</span>
        <ArrowUpRight className="size-4" />
      </Link>
      <div className="flex flex-col gap-1 justify-center items-center">
        <h1 className="text-[30px] font-bold text-[#18171D]">
          Here's your website!
        </h1>
        <p className="text-[#5F5F69] text-sm">
          Preview and customize the look — you can always change this later.
        </p>
      </div>
      <div className="w-full h-full flex gap-4">
        <div className="w-[65%] rounded-2xl border border-[#E2E0E6] overflow-hidden">
          <div className="w-full p-4 px-6 bg-[#F1F0EC] flex gap-2 items-center">
            <div className="flex gap-1 items-center h-full">
              <div className="size-2 bg-[#D1D1D1] rounded-full" />
              <div className="size-2 bg-[#D1D1D1] rounded-full" />
              <div className="size-2 bg-[#D1D1D1] rounded-full" />
            </div>
            <p className="text-xs text-[#6C6C77] py-1 px-3 rounded-full bg-white">
              creators/{username}
            </p>
          </div>
          <div className="w-full border-b border-[#E2E0E6] flex justify-between items-center p-4 px-6">
            <div className="flex gap-4 items-center">
              <p className="text-[10px] font-semibold underline underline-offset-4">
                Home
              </p>
              <p className="text-[10px] font-semibold">Exclusive</p>
            </div>
            <div className="flex gap-4 items-center">
              <button className="text-[10px] font-semibold cursor-pointer">
                Login
              </button>
              <button className="bg-[#592EFF] text-white rounded-sm px-3 py-2 text-[10px] font-semibold cursor-pointer">
                Join
              </button>
              <Send className="size-[10px]" />
            </div>
          </div>
          <div className="w-full p-6 flex gap-4">
            <div className="w-[30%] flex flex-col gap-6">
              <div className="w-full rounded-xl overflow-hidden bg-[#F1F0EC]">
                <div className="w-full h-[220px] relative">
                  <Image
                    src="/yogadp.jpg"
                    alt="Yoga-Profile"
                    className="w-full h-fullobject-cover rounded-b-xl"
                    fill
                  />
                </div>

                <div className="flex flex-col justify-center items-center gap-2 mt-4 px-4 pt-4 relative">
                  <div className="size-[60px] rounded-full border-2 border-[#592EFF] absolute -top-12 left-1/2 -translate-x-1/2    -translate-y-1.2 overflow-hidden">
                    <Image
                      src="/maya.jpg"
                      alt="Maya Chan"
                      className="w-full h-full object-cover"
                      fill
                    />
                  </div>
                  <p className="text-sm font-semibold">Maya Chan</p>
                  <p className="text-[10px] text-[#5F5F69] font-semibold text-center line-clamp-3">
                    Yoga teacher & wellness coach · slow living advocate.
                    Sharing what’s helping me build a life that feels good, one
                    mindful step at a time
                  </p>
                  <div className="w-full flex gap-2 justify-center items-center">
                    <button className="w-full bg-[#592EFF] text-white rounded-sm px-3 py-2 text-[10px] font-semibold cursor-pointer">
                      Send Enquiry
                    </button>
                    <button className="w-full border border-[#E2E0E6] bg-white rounded-sm px-3 py-2 text-[10px] font-semibold cursor-pointer">
                      Connect
                    </button>
                  </div>
                </div>
              </div>
              <div className="w-full bg-[#F1F0EC] p-4 rounded-xl">
                <h5 className="text-sm font-semibold">Highlights</h5>
                <div className="w-full flex gap-3 items-center overflow-hidden">
                  <div className="w-[32px] shrink-0 flex flex-col gap-2 justify-center items-center mt-4">
                    <div className="size-[32px] bg-white rounded-md" />
                    <p className="text-[9px]">Yoga</p>
                  </div>
                  <div className="w-[32px] shrink-0 flex flex-col gap-2 justify-center items-center mt-4">
                    <div className="size-[32px] bg-white rounded-md" />
                    <p className="text-[9px]">Recipes</p>
                  </div>

                  <div className="w-[32px] shrink-0 flex flex-col gap-2 justify-center items-center mt-4">
                    <div className="size-[32px] bg-white rounded-md" />
                    <p className="text-[9px]">Studio</p>
                  </div>
                  <div className="w-[32px] shrink-0 flex flex-col gap-2 justify-center items-center mt-4">
                    <div className="size-[32px] bg-white rounded-md" />
                    <p className="text-[9px]">Q&A</p>
                  </div>
                  <div className="w-[32px] shrink-0 flex flex-col gap-2 justify-center items-center mt-4">
                    <div className="size-[32px] bg-white rounded-md" />
                    <p className="text-[9px]">Travel</p>
                  </div>
                  <div className="w-[32px] shrink-0 flex flex-col gap-2 justify-center items-center mt-4">
                    <div className="size-[32px] bg-white rounded-md" />
                    <p className="text-[9px]">Trip</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[45%] flex flex-col gap-3">
              <div className="w-full flex gap-2 items-center ">
                <div className="p-1.5 text-[10px] px-2 font-semibold rounded-full bg-[#353241] text-white">
                  All
                </div>
                <div className="p-1.5 text-[10px] px-2 font-semibold rounded-full bg-white border border-[#E2E0E6]">
                  Members Only
                </div>
                <div className="p-1.5 text-[10px] px-2 font-semibold rounded-full bg-white border border-[#E2E0E6]">
                  Public
                </div>
              </div>
              <p className="text-xs font-semibold text-[#353241] ">Recent</p>
              <div className="w-full flex flex-col gap-2">
                <div className="flex items-center">
                  <Pin className="size-3 stroke-2 text-[#353241]" />
                  <p className="text-[10px] font-semibold text-[#353241] ">
                    Pinned
                  </p>
                  <p className="text-[10px] text-[#6B6879] ml-1">1h ago</p>
                </div>
                <div className="w-full flex gap-1">
                  <div className="w-[65%] h-[180px] bg-[#D0CECB] flex justify-center items-center rounded-l-2xl">
                    <ImageIcon className="size-4 " />
                  </div>
                  <div className="w-[35%] h-[180px] flex flex-col gap-1 rounded-r-2xl overflow-hidden">
                    <div className="w-full h-[50%] bg-[#D0CECB] flex justify-center items-center ">
                      <ImageIcon className="size-4 " />
                    </div>
                    <div className="w-full h-[50%] bg-[#D0CECB] flex justify-center items-center ">
                      <ImageIcon className="size-4 " />
                    </div>
                  </div>
                </div>
                <p className="text-[10px] font-medium">
                  Sunday market haul + what’s in my studio bag this week
                </p>
              </div>
              <div className="w-full flex flex-col gap-2 border-t border-[#F0EEEB] pt-2">
                <div className="flex items-center">
                  <p className="text-[10px] text-[#6B6879] ml-1">5h ago</p>
                </div>
                <div className="w-full flex gap-1">
                  <div className="w-[65%] h-[180px] bg-[#D0CECB] flex justify-center items-center rounded-l-2xl">
                    <ImageIcon className="size-4 " />
                  </div>
                  <div className="w-[35%] h-[180px] flex flex-col gap-1 rounded-r-2xl overflow-hidden">
                    <div className="w-full h-[50%] bg-[#D0CECB] flex justify-center items-center ">
                      <ImageIcon className="size-4 " />
                    </div>
                    <div className="w-full h-[50%] bg-[#D0CECB] flex justify-center items-center ">
                      <ImageIcon className="size-4 " />
                    </div>
                  </div>
                </div>
                <p className="text-[10px] font-medium">Studio Shoot</p>
              </div>
            </div>
            <div className="w-[25%] flex flex-col gap-3">
              <div className="w-full flex justify-between items-center">
                <p className="text-[12px] font-semibold text-[#353241]">
                  Subscriptions
                </p>
                <p className="text-[9px] font-semibold text-[#353241] flex items-center">
                  View all <ChevronRight className="size-3" />
                </p>
              </div>
              <div className="w-full p-4   rounded-xl flex flex-col gap-2 bg-[#F1F0EC]">
                <div className="flex flex-col">
                  <p className="text-[10px] font-semibold text-[#353241]">
                    Community
                  </p>
                  <p>
                    <span className="text-xs font-bold">₹199</span>
                    <span className="text-[8px] text-[#6B6879]">/mo</span>
                  </p>
                </div>
                <div className="w-full flex flex-col gap-1.5">
                  <p className="text-[10px] text-[#6B6879]">
                    Community posts & Lives
                  </p>
                  <button className="w-full bg-[#592EFF] text-white rounded-sm px-3 py-2 text-[10px] font-semibold cursor-pointer">
                    Subscribe
                  </button>
                </div>
              </div>
              <div className="w-full p-4 rounded-xl flex flex-col gap-2 bg-[#F1F0EC]">
                <div className="flex flex-col">
                  <p className="text-[10px] font-semibold text-[#353241]">
                    Inner Circle
                  </p>
                  <p>
                    <span className="text-xs font-bold">₹599</span>
                    <span className="text-[8px] text-[#6B6879]">/mo</span>
                  </p>
                </div>
                <div className="w-full flex flex-col gap-1.5">
                  <p className="text-[10px] text-[#6B6879]">
                    Everything + 1:1 access
                  </p>
                  <button className="w-full bg-[#592EFF] text-white rounded-sm px-3 py-2 text-[10px] font-semibold cursor-pointer">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[35%] flex flex-col gap-6">
          <div className="w-full p-6 rounded-2xl border border-[#e2e0e6] flex flex-col gap-4">
            <p className="text-xl font-bold ">Make it yours</p>
            <p className="text-[13px] text-[#5F5F69]">
              Pick a look for your site. You can change this anytime.
            </p>
            <p className="text-[13px] text-[#5F5F69]">Color</p>
            <div className="w-full flex gap-8 items-end">
              <div className="flex flex-col gap-2 justify-center items-center ">
                <div className="border-2 p-1.5 rounded-full">
                  <div className="size-[32px] shrink-0 bg-[#592EFF] rounded-full border " />
                </div>
                <p className="text-[9px]">Purple</p>
              </div>
              <div className="w-[32px] shrink-0 flex flex-col gap-3.5 justify-center items-center mt-4">
                <div className="size-[32px] bg-[#000100] rounded-full" />
                <p className="text-[9px]">Charcoal</p>
              </div>

              <div className="w-[32px] shrink-0 flex flex-col gap-3.5 justify-center items-center mt-4">
                <div className="size-[32px] bg-[#FF4D00] rounded-full" />
                <p className="text-[9px]">Orange</p>
              </div>
              <div className="w-[32px] shrink-0 flex flex-col gap-3.5 justify-center items-center mt-4">
                <div className="size-[32px] bg-[#E9281F] rounded-full" />
                <p className="text-[9px]">Red</p>
              </div>
            </div>
            <p className="text-[#5F5F69] text-[13px]">Font</p>
            <div className="flex flex-col gap-2.5">
              <div className="bg-[#F1F0EC] border-2 border-[#17171c] px-3.5 py-2.5 flex items-center gap-2.5 rounded-xl">
                <p className="text-lg font-semibold">Aa</p>
                <p className="text-[13px]">Geist</p>
              </div>
              <div className="bg-[#F1F0EC] px-3.5 py-2.5 border border-[#E2E0E6] flex items-center gap-2.5 rounded-xl">
                <p className="text-lg font-medium">Aa</p>
                <p className="text-[13px]">Figtree</p>
              </div>
              <div className="bg-[#F1F0EC] px-3.5 py-2.5 border border-[#E2E0E6] flex items-center gap-2.5 rounded-xl">
                <p className="text-lg font-medium">Aa</p>
                <p className="text-[13px]">DM Sans</p>
              </div>
              <div className="bg-[#F1F0EC] px-3.5 py-2.5 border border-[#E2E0E6] flex items-center gap-2.5 rounded-xl">
                <p className="text-lg font-medium">Aa</p>
                <p className="text-[13px]">Urbanist</p>
              </div>
            </div>
          </div>
          <div className="w-full p-6 rounded-2xl border border-[#e2e0e6] flex flex-col gap-4">
            <div className="flex gap-2 items-center">
              <ImageIcon className="size-4.5 stroke-1" />
              <p className="text-[#5F5F69] text-sm">
                Post exclusive content for your subscribers
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <PanelTop className="size-4.5 stroke-1" />
              <p className="text-[#5F5F69] text-sm">
                Sell memberships & one-off unlocks
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <LinkIcon className="size-4.5 stroke-1" />
              <p className="text-[#5F5F69] text-sm">
                Replace every other bio link with this one
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-4 items-center mb-24">
        <button className="bg-[#592EFF] text-white p-3 rounded-lg cursor-pointer">
          Complete building the website
        </button>
        <button
          onClick={navigateDashboard}
          className="bg-[##FAFAF8] border border-[#e2e0e6] p-3 rounded-lg cursor-pointer"
        >
          Skip to dashboard
        </button>
      </div>
    </section>
  );
}

export default UserWebsite;
