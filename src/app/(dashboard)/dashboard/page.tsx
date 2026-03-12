"use client";

import { useSession } from "next-auth/react";
import MessageList from "./components/MessageList";
import SwitchBox from "./components/SwitchBox";

export default function Dashboard() {
  const { data: session } = useSession();

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">
        Welcome {session?.user?.username}
      </h1>
      <SwitchBox/>
      {/* <MessageList/> */}
    </div>
  );
}