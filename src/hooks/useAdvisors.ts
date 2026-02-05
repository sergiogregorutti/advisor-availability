"use client";

import { useState, useEffect, useCallback } from "react";
import { Advisor } from "@/types/advisor";
import { fetchAdvisors, fetchAdvisorAvailability } from "@/services/api";

const POLLING_INTERVAL = 30000;

interface UseAdvisorsResult {
  advisors: Advisor[];
  loading: boolean;
  error: string | null;
}

export function useAdvisors(): UseAdvisorsResult {
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAdvisors = useCallback(async () => {
    try {
      const data = await fetchAdvisors();
      setAdvisors(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load advisors");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateAvailability = useCallback(async () => {
    if (advisors.length === 0) return;

    console.log("[Polling] Updating advisor availability...");

    try {
      const availabilityPromises = advisors.map((advisor) =>
        fetchAdvisorAvailability(advisor.id)
      );

      const availabilities = await Promise.all(availabilityPromises);

      setAdvisors((currentAdvisors) =>
        currentAdvisors.map((advisor) => {
          const availability = availabilities.find((a) => a.id === advisor.id);
          if (availability) {
            return {
              ...advisor,
              "call-availability": availability["call-availability"],
              "chat-availability": availability["chat-availability"],
            };
          }
          return advisor;
        })
      );

      console.log("[Polling] Availability updated successfully");
    } catch (err) {
      console.error("[Polling] Failed to update availability:", err);
    }
  }, [advisors]);

  useEffect(() => {
    loadAdvisors();
  }, [loadAdvisors]);

  useEffect(() => {
    if (advisors.length === 0) return;

    const intervalId = setInterval(updateAvailability, POLLING_INTERVAL);

    return () => clearInterval(intervalId);
  }, [advisors.length, updateAvailability]);

  return { advisors, loading, error };
}
