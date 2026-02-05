"use client";

import Image from "next/image";
import { Advisor } from "@/types/advisor";
import { ActionButton } from "./ActionButton";

interface AdvisorCardProps {
  advisor: Advisor;
}

export function AdvisorCard({ advisor }: AdvisorCardProps) {
  const handleCallClick = () => {
    console.log(`Calling ${advisor.name}...`);
  };

  const handleChatClick = () => {
    console.log(`Starting chat with ${advisor.name}...`);
  };

  return (
    <div className="flex items-start gap-4 py-6 border-b border-gray-200 last:border-b-0">
      <div className="flex-shrink-0">
        <Image
          src={advisor.profilePictureUrl}
          alt={advisor.name}
          width={100}
          height={100}
          className="rounded-full object-cover w-24 h-24"
          unoptimized
        />
      </div>

      <div className="flex-grow min-w-0 pt-1">
        <h3 className="text-xl font-medium text-[#4DB6AC]">
          {advisor.name}
        </h3>
      </div>

      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <p className="text-gray-700 text-base font-bold mb-1">
          {advisor.price}
        </p>
        <ActionButton
          type="call"
          available={advisor["call-availability"] === 1}
          onClick={handleCallClick}
        />
        <ActionButton
          type="chat"
          available={advisor["chat-availability"] === 1}
          onClick={handleChatClick}
        />
      </div>
    </div>
  );
}
