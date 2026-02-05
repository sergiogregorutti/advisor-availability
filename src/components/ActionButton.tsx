"use client";

import { FiPhone } from "react-icons/fi";
import { BiMessageDetail } from "react-icons/bi";

interface ActionButtonProps {
  type: "call" | "chat";
  available: boolean;
  onClick?: () => void;
}

export function ActionButton({ type, available, onClick }: ActionButtonProps) {
  const Icon = type === "call" ? FiPhone : BiMessageDetail;
  const label = type === "call"
    ? (available ? "CALL NOW" : "CALL LATER")
    : (available ? "CHAT NOW" : "CHAT LATER");

  const baseClasses = "flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors w-36";
  const activeClasses = "bg-[#4DB6AC] hover:bg-[#3d9e94] text-white cursor-pointer";
  const disabledClasses = "bg-gray-200 text-gray-400 cursor-not-allowed";

  return (
    <button
      className={`${baseClasses} ${available ? activeClasses : disabledClasses}`}
      onClick={available ? onClick : undefined}
      disabled={!available}
    >
      <Icon className="text-base" />
      <span>{label}</span>
    </button>
  );
}
