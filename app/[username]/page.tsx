import { Suspense } from "react";
import UserWebsite from "@/components/UserWebsite";

export default function Page({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  return (
    <Suspense fallback={<div />}>
      <UserPage params={params} />
    </Suspense>
  );
}

async function UserPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;

  return <UserWebsite username={username} />;
}
