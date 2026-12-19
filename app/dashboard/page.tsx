import BookingsTab from "@/components/BookingsTab";
import LeftPanel from "@/components/LeftPanel";

function page() {
  return (
    <main>
      <div className="w-full flex">
        <LeftPanel />
        <BookingsTab />
      </div>
    </main>
  );
}

export default page;
