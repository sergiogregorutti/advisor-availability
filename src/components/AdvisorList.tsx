"use client";

import { useAdvisors } from "@/hooks/useAdvisors";
import { AdvisorCard } from "./AdvisorCard";

export function AdvisorList() {
  const { advisors, loading, error } = useAdvisors();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4DB6AC]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-[#4DB6AC] text-white rounded-md hover:bg-[#3d9e94] transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (advisors.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No advisors available at the moment.</p>
      </div>
    );
  }

  return (
    <div>
        {advisors.map((advisor, index) => (
          <AdvisorCard key={`${advisor.id}-${index}`} advisor={advisor} />
        ))}
    </div>
  );
}
